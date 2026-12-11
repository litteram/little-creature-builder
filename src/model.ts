import LZString from "lz-string"
import { signal, computed } from "@preact/signals"
import { sum, sump, mulp } from "./utils.js"
import * as tables from "./tables.js"
import { db } from "./db.js"
import { library } from "./library.js"

export type Abilities = {
  str: number
  dex: number
  con: number
  int: number
  wis: number
  cha: number
}

export type AbilityNames = keyof Abilities

export type SavingThrows = [number, tables.Stat, tables.Stat?][]
export type Die = keyof typeof tables.dies_avg
export type DamageType = typeof tables.damage_types[number]

export type Attack = {
  id: string
  name: string
  description: string
  die_num: number
  die: Die
  mod: number
  type: DamageType
  reach: number
  /** Damage type for a spell-like attack effect (no dice of its own). */
  effect?: string
  /** Ability the target checks against; the creature's score is the DC. */
  dc?: AbilityNames
}

export type MultiAttack = {
  id: string
  times: number
}

export type Properties = {
  condition_immunities: string[]
  condition_weaknesses: string[]
  damage_weaknesses: string[]
  damage_resistances: string[]
  damage_immunities: string[]
  languages: string[]
  special_senses: string[]
}

export type Spell = {
  id: string
  times: number
  name: string
  /** Free-text effect description, reusable via the spell library. */
  description?: string
  /** Damage type of the spell's effect, e.g. "fire". */
  damage_type?: DamageType
  /** Ability the target checks against; the creature's score is the DC. */
  dc?: AbilityNames
}

/** Ability abbreviations shown on the sheet and in the PDF. */
export const abilityNames: AbilityNames[] = ["str", "dex", "con", "int", "wis", "cha"]

export type StatBlock = {
  uid: string

  name: string
  level: number
  role: tables.Role
  modifier: tables.Modifier
  alignment: string
  category: string
  size: keyof typeof tables.HitDies

  armor_class: number
  hit_die: [number, Die, number]
  hit_points: number
  attack_bonus: number
  damage_per_action: number
  spell_dc: number[]
  initiative: number
  perception: number
  stealth: number
  speed: number
  experience: number
  saving_throws: SavingThrows
  ability_modifiers: Abilities
  challenge_rating: string

  attacks: Attack[]
  spells: Spell[]
  multiattacks: MultiAttack[]
  properties: Partial<Properties>
}

function templateByLevel(lvl: number): tables.SimpleMonster {
  return tables.levels.find((i) => i.level == lvl) ?? tables.levels[5]
}

/**
 * Stable creature id.
 *
 * The identity fields are joined with a separator before hashing so that
 * ("bob", level 2) and ("bo", level "b2") can never collide. The hash is
 * deterministic: same identity fields, same uid, even across reloads.
 */
export function generateUid(opts: Partial<StatBlock>): string {
  const key = [
    opts.name ?? "",
    String(opts.level ?? ""),
    opts.role ?? "",
    opts.modifier ?? "",
    opts.size ?? "",
  ].join("\u0000")

  let h1 = 0xdeadbeef ^ key.length
  let h2 = 0x41c6ce57 ^ key.length
  for (let i = 0; i < key.length; i++) {
    const ch = key.charCodeAt(i)
    h1 = Math.imul(h1 ^ ch, 2654435761)
    h2 = Math.imul(h2 ^ ch, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  const hash = 4294967296 * (2097151 & h2) + (h1 >>> 0)

  return hash.toString(16).padStart(12, "0")
}

export function createCreature(opts: Partial<StatBlock>): StatBlock {
  const role = tables.roles[opts.role ?? "soldier"] ?? tables.roles.soldier
  const modifier = tables.modifiers[opts.modifier ?? "normal"] ?? tables.modifiers.normal
  const template = templateByLevel(opts.level ?? 0)
  const size = opts.size && opts.size in tables.HitDies
    ? opts.size
    : "medium"

  const savingThrowsMods = template.saving_throws.map(
    (s: number) => s + role.saving_throws + modifier.saving_throws)

  const saving_throws: SavingThrows = [
    [savingThrowsMods[0], role.stat_priorities[0] as tables.Stat, role.stat_priorities[1] as tables.Stat],
    [savingThrowsMods[1], role.stat_priorities[2] as tables.Stat],
    [savingThrowsMods[2], role.stat_priorities[4] as tables.Stat],
  ]

  const ability_modifiers: Abilities = {
    str: 0,
    dex: 0,
    con: 0,
    int: 0,
    wis: 0,
    cha: 0,
  }
  // (abilityNames comes from the exported constant above)
  abilityNames.forEach((_name, i) => {
    ability_modifiers[role.stat_priorities[i]] = template.ability_modifiers[i]
  })

  const hit_points = mulp("hit_points", template, role, modifier)
  const experience = mulp("experience", template, modifier)
  const challenge_rating = calculateChallengeRating({ experience })

  return {
    uid: generateUid(opts),

    name: opts.name ?? "",
    level: template.level,
    role: opts.role ?? "soldier",
    modifier: opts.modifier ?? "normal",
    size,
    category: opts.category ?? "",
    alignment: opts.alignment ?? "",

    armor_class: sump("armor_class", template, role, modifier),
    hit_die: calculateHitDie({
      size,
      ability_modifiers,
      hit_points,
    }),
    hit_points,
    attack_bonus: sump("attack_bonus", template, role, modifier),
    damage_per_action: mulp("damage_per_action", template, role, modifier),
    spell_dc: template.spell_dc
      .map((spell_dc: number) => spell_dc + modifier.spell_dc),
    initiative: sum(
      template.proficiency_bonus,
      role.initiative,
      modifier.initiative,
    ),
    perception: sum(
      template.proficiency_bonus,
      role.perception,
      modifier.perception,
    ),
    stealth: sum(0, modifier.stealth),
    speed: sum(25, role.speed),
    experience,
    challenge_rating,
    saving_throws,
    ability_modifiers,

    spells: opts.spells ?? [],
    multiattacks: opts.multiattacks ?? [],
    attacks: opts.attacks ?? [],
    properties: opts.properties ?? {},
  }
}

/**
 * From HP to die + constitution modifier estimates.
 *
 * Pick the smallest die count whose average rolls can reach the creature's
 * hit points within a tolerance ("sway") of 15% of max hp.
 */
function calculateHitDie(sb: Partial<StatBlock>): [number, Die, number] {
  const size = sb.size && sb.size in tables.HitDies ? sb.size : "medium"
  const die: Die = tables.HitDies[size]
  const estimate = tables.dies_avg[die]
  const con = sb.ability_modifiers?.con ?? 0
  const hp = sb.hit_points ?? 0

  const sway = Math.ceil((hp / 100) * 15)
  let dies = 0
  let result = 0
  while (result < hp - sway) {
    dies += 1
    result = estimate * dies
  }
  if (dies === 0) dies = 1

  return [
    dies,
    die,
    con * dies,
  ]
}

function calculateChallengeRating(sb: Partial<StatBlock>): string {
  let result = "0"
  for (let cr of tables.cr_exp) {
    if ((sb.experience ?? 0) >= cr.exp) {
      result = cr.cr
    } else {
      break
    }
  }

  return result
}

export function modToAbilityScore(mod: number): number {
  return 10 + Math.floor(
    mod * 2
  )
}

/**
 * The ability score a player must beat for a DC-using entry: the
 * creature's own score for that ability. E.g. a monster with INT 21
 * casting an INT-save spell sets the target at 21. Returns undefined
 * when no ability is chosen or the creature lacks that score.
 */
export function entryDC(sb: StatBlock, ability?: AbilityNames): number | undefined {
  if (!ability) return undefined
  const mod = sb.ability_modifiers?.[ability]
  if (mod === undefined) return undefined
  return modToAbilityScore(mod)
}

export function attackDamage(atk: Attack) {
  const mediumDmg = tables.dies_avg[atk.die]
  const maxDie = parseInt(atk.die.replace(/[^\d]/, ""))

  return {
    min: atk.die_num + atk.mod,
    avg: mediumDmg * atk.die_num + atk.mod,
    max: maxDie * atk.die_num + atk.mod,
  }
}

export function encode(data: StatBlock): string {
  return encodeURIComponent(LZString.compressToEncodedURIComponent(JSON.stringify(data)))
}

export function decode(data: string) {
  const str = LZString.decompressFromEncodedURIComponent(decodeURIComponent(data))
  if (str === null) throw new Error("corrupt permalink")
  return JSON.parse(str)
}

const isStr = (x: unknown): x is string => typeof x === "string"
const isNum = (x: unknown): x is number => typeof x === "number" && Number.isFinite(x)
const isArr = (x: unknown): x is unknown[] => Array.isArray(x)
const isStrArr = (x: unknown): x is string[] => isArr(x) && x.every(isStr)
const isObj = (x: unknown): x is Record<string, unknown> =>
  typeof x === "object" && x !== null && !Array.isArray(x)

/**
 * Validate externally-supplied creature data (JSON import / permalink) before
 * it is merged into state, so malformed input cannot poison the UI. Returns a
 * Partial<StatBlock> with only the recognised, well-shaped fields; throws on
 * input that is not even object-like.
 */
export function sanitize(raw: unknown): Partial<StatBlock> {
  if (!isObj(raw)) throw new Error("creature data must be an object")
  const x = raw as Record<string, unknown>
  const out: Partial<StatBlock> = {}

  if (isStr(x.name)) out.name = x.name
  if (isStr(x.category)) out.category = x.category
  if (isStr(x.alignment)) out.alignment = x.alignment
  if (isNum(x.level)) out.level = x.level
  if (isStr(x.role) && x.role in tables.roles) out.role = x.role as tables.Role
  if (isStr(x.modifier) && x.modifier in tables.modifiers) out.modifier = x.modifier as tables.Modifier
  if (isStr(x.size) && x.size in tables.HitDies) out.size = x.size as keyof typeof tables.HitDies

  if (isArr(x.attacks)) {
    out.attacks = x.attacks.filter(
      (a): a is Attack =>
        isObj(a) && isStr(a.id) && isStr(a.name) && isStr(a.description) &&
        isNum(a.die_num) && isStr(a.die) && a.die in tables.dies_avg &&
        isNum(a.mod) && isStr(a.type) && isNum(a.reach) &&
        (a.effect === undefined || isStr(a.effect)) &&
        (a.dc === undefined || (isStr(a.dc) && abilityNames.includes(a.dc as AbilityNames)))
    ) as Attack[]
  }
  if (isArr(x.multiattacks)) {
    out.multiattacks = x.multiattacks.filter(
      (a): a is MultiAttack => isObj(a) && isStr(a.id) && isNum(a.times)
    ) as MultiAttack[]
  }
  if (isArr(x.spells)) {
    out.spells = x.spells.filter(
      (s): s is Spell =>
        isObj(s) && isStr(s.id) && isStr(s.name) && isNum(s.times) &&
        (s.description === undefined || isStr(s.description)) &&
        (s.damage_type === undefined ||
          (isStr(s.damage_type) && (tables.damage_types as readonly string[]).includes(s.damage_type))) &&
        (s.dc === undefined || (isStr(s.dc) && abilityNames.includes(s.dc as AbilityNames)))
    ) as Spell[]
  }

  if (isObj(x.properties)) {
    const props: Partial<Properties> = {}
    for (const key of [
      "condition_immunities", "condition_weaknesses", "damage_weaknesses",
      "damage_resistances", "damage_immunities", "languages", "special_senses",
    ] as const) {
      if (isStrArr(x.properties[key])) props[key] = x.properties[key] as string[]
    }
    out.properties = props
  }

  return out
}

function readJson<T>(key: string): T | undefined {
  const raw = localStorage.getItem(key)
  if (raw === null) return undefined
  try {
    return JSON.parse(raw) as T
  } catch {
    console.warn(`corrupt localStorage entry "${key}", ignoring`)
    return undefined
  }
}

/**
 * Deep-merge plain objects: right-hand values win; plain objects are merged
 * recursively, everything else (arrays, scalars) is replaced.
 */
function mergeDeep<T>(base: T, patch: Partial<T>): T {
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) }
  for (const [k, v] of Object.entries(patch as Record<string, unknown>)) {
    const prev = out[k]
    out[k] = (isObj(prev) && isObj(v))
      ? mergeDeep(prev, v as Record<string, unknown>)
      : v
  }
  return out as T
}

/**
 * App state lives in signals so preact re-renders reactively. Plain
 * property access (`state.current`, `state.list`) keeps working everywhere;
 * render code must also touch `version` to subscribe.
 */
const stateVersion = signal(0)
const currentState = signal<StatBlock>(createCreature({
  name: "Creature",
  level: 0,
  role: "soldier",
  modifier: "normal",
  size: "small",
  attacks: [],
  multiattacks: [],
}))
const currentList = signal<{ [key: string]: StatBlock }>({})
const listLoaded = signal(false)

/** Namespaced keys, Redis-style: `model_name:key`. */
const NS_CURRENT = "current"
const CURRENT_EDITOR = "editor"
const NS_COMPENDIUM = "compendium"
const MIGRATED_FLAG = "meta:migrated-v1"

/** Legacy localStorage keys (one-shot migration source). */
const LEGACY_CURRENT_KEY = "LMM_Current"
const LEGACY_COMPENDIUM_KEY = "LMM_Compendium"

export const state = {
  /** Bumped on every state change; read this in render code to subscribe. */
  version: computed(() => stateVersion.value),

  get list(): { [key: string]: StatBlock } {
    stateVersion.value
    return currentList.value
  },
  set list(v: { [key: string]: StatBlock }) {
    currentList.value = v
    stateVersion.value++
  },

  /** False until the compendium has been read from the database. */
  get listLoaded(): boolean {
    stateVersion.value
    return listLoaded.value
  },
  set listLoaded(v: boolean) {
    listLoaded.value = v
    stateVersion.value++
  },

  get current(): StatBlock {
    stateVersion.value
    return currentState.value
  },
  set current(v: StatBlock) {
    currentState.value = v
    stateVersion.value++
  },

  /** Synchronous seed (tests, no-permalink boot). Persistence comes later. */
  init(creature?: Partial<StatBlock>) {
    state.current = createCreature(creature ?? {})
    stateVersion.value++
  },
  /** Load externally-supplied data (JSON import / permalink). */
  load(raw: unknown) {
    state.set(sanitize(raw))
  },
  update() {
    state.current = createCreature(state.current)
    void db().put(db().key(NS_CURRENT, CURRENT_EDITOR), state.current)
  },
  set(data: Partial<StatBlock>) {
    state.current = mergeDeep(state.current, data)
    state.update()
  },
}

/**
 * One-time migration of the legacy localStorage blobs into the namespaced
 * database. Runs once (flag in `meta:`); failures leave the flag unset so the
 * next boot retries.
 */
export async function migrateFromLocalStorage(): Promise<void> {
  if (typeof localStorage === "undefined") return
  const store = db()
  let flag: unknown
  try {
    flag = await store.get(MIGRATED_FLAG)
  } catch {
    return // database not usable; skip migration silently
  }
  if (flag) return

  const legacyCurrent = readJson<Partial<StatBlock>>(LEGACY_CURRENT_KEY)
  if (legacyCurrent) {
    await store.put(store.key(NS_CURRENT, CURRENT_EDITOR), createCreature(legacyCurrent))
  }
  const legacyList = readJson<{ [key: string]: StatBlock }>(LEGACY_COMPENDIUM_KEY)
  if (legacyList) {
    for (const uid of Object.keys(legacyList)) {
      const sb = legacyList[uid]
      if (isObj(sb)) await store.put(store.key(NS_COMPENDIUM, uid), sb)
    }
  }
  try {
    await store.put(MIGRATED_FLAG, true)
  } catch {
    // flag write failed; migration will simply run again next boot
  }
}


/**
 * Compendium: one database entry per creature, key `compendium:<uid>`.
 *
 * The signal `state.list` is an in-memory projection; every mutation writes
 * through to the database and then refreshes the projection, so UI code stays
 * synchronous while the source of truth is IndexedDB (or the memory fallback).
 */
export const compendium = {
  /**
   * Restore the editor draft from `current:editor` when no creature was
   * supplied (no permalink). Falls back to a fresh creature.
   */
  async loadCurrent(): Promise<Partial<StatBlock> | undefined> {
    try {
      const raw = await db().get(db().key(NS_CURRENT, CURRENT_EDITOR))
      return isObj(raw) ? raw as Partial<StatBlock> : undefined
    } catch {
      return undefined
    }
  },

  /** Read `compendium:*` into the projection. Call once at startup. */
  async load(): Promise<void> {
    const store = db()
    const prefix = store.key(NS_COMPENDIUM, "")
    const rows = await store.scan(prefix)
    const list: { [key: string]: StatBlock } = {}
    for (const { key, value } of rows) {
      const uid = key.slice(prefix.length)
      if (isObj(value) && isStr((value as any).uid)) list[uid] = value as StatBlock
    }
    state.list = list
    state.listLoaded = true
  },

  async save(sb: StatBlock): Promise<void> {
    const store = db()
    await store.put(store.key(NS_COMPENDIUM, sb.uid), sb)
    state.list = { ...state.list, [sb.uid]: sb }
  },

  async remove(uid: string): Promise<void> {
    const store = db()
    await store.delete(store.key(NS_COMPENDIUM, uid))
    const list = { ...state.list }
    delete list[uid]
    state.list = list
  },

  /**
   * Drop entries stored under a stale uid (e.g. after a rename). Only
   * meaningful against the projection after load().
   */
  prune(): void {
    const stale = Object.keys(state.list).filter((uid) => state.list[uid].uid !== uid)
    for (const uid of stale) {
      delete state.list[uid]
      void db().delete(db().key(NS_COMPENDIUM, uid))
    }
  },
}

function randomId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID().slice(0, 8)
  }
  return Math.random().toString(36).slice(2, 10)
}

export const attack = {
  new(entry?: Partial<Attack>) {
    state.set({
      attacks: [...state.current.attacks, {
        id: randomId(),
        name: "",
        die_num: 1,
        description: "",
        die: "d4",
        type: "slashing",
        mod: 0,
        reach: 5,
        ...entry,
      }],
    })
  },
  remove(attack: Partial<Attack>) {
    state.set({
      attacks: state.current.attacks.filter((atk) => atk.id !== attack.id),
    })
  },
  set(atk: Attack) {
    state.set({
      attacks: state.current.attacks.map((k) => (k.id === atk.id ? atk : k)),
    })
  },
}

export const spell = {
  new(entry?: Partial<Spell>) {
    state.set({
      spells: [...state.current.spells, {
        id: randomId(),
        times: 0,
        name: "",
        description: "",
        ...entry,
      }],
    })
    spell.sort()
  },
  /** Add every spell of a library kind that is not already on the sheet. */
  addFromLibrary(kind: "spell") {
    const existing = new Set(state.current.spells.map((s) => s.name))
    const picks = library.get(kind).filter((e) => !existing.has(e.name))
    if (picks.length === 0) return
    const added = picks.map((e) => {
      const data = e.data as Partial<Spell>
      return {
        id: randomId(),
        times: 0,
        name: e.name,
        description: data?.description ?? "",
        damage_type: data?.damage_type,
        dc: data?.dc,
      }
    })
    state.set({ spells: [...state.current.spells, ...added] })
    spell.sort()
  },
  remove(item: Spell) {
    state.set({
      spells: state.current.spells.filter(
        (s) => s.id !== item.id
      )
    })
    spell.sort()
  },
  set(item: Spell, patch: Partial<Spell>) {
    state.set({
      spells: state.current.spells.map((s) => (s.id === item.id) ? { ...s, ...patch } : s),
    })
    // re-sort only when the sort key changes, not on every keystroke
    if (patch.times !== undefined) spell.sort()
  },
  sort() {
    state.set({
      spells: [...state.current.spells].sort(
        (a, b) => {
          if (a.times === b.times) {
            return (a.name).localeCompare(b.name)
          } else {
            return a.times < b.times ? -1 : 1
          }
        }
      )
    })
  },
}

export const multiattack = {
  new() {
    state.set({
      multiattacks: [...state.current.multiattacks, {
        id: state.current.attacks[0]?.id ?? "",
        times: 2,
      }],
    })
  },
  remove(item: MultiAttack) {
    // remove by identity, not by id: two rows may share an id
    const idx = state.current.multiattacks.indexOf(item)
    if (idx < 0) return
    const list = [...state.current.multiattacks]
    list.splice(idx, 1)
    state.set({ multiattacks: list })
  },
  set(item: MultiAttack, patch: Partial<MultiAttack>) {
    state.set({
      multiattacks: state.current.multiattacks.map((m) => (m === item) ? { ...m, ...patch } : m),
    })
  },
}

export type AttackLibraryEntry = Omit<Attack, "id">
export type SpellLibraryEntry = {
  name: string
  description?: string
  damage_type?: DamageType
  dc?: AbilityNames
}

/**
 * Library bridges: copy a creature's attack/spell into the reusable library
 * (keyed by name, so saving twice updates in place), and load the library at
 * startup. Names are the identity for library entries.
 */
export const libraryBridge = {
  async saveAttack(atk: Attack): Promise<void> {
    const existing = library.get("attack").find((e) => e.name === atk.name && atk.name !== "")
    const { id: _drop, ...data } = atk
    await library.save("attack", { id: existing?.id, name: atk.name, data })
  },

  async saveSpell(sp: Spell): Promise<void> {
    const existing = library.get("spell").find((e) => e.name === sp.name && sp.name !== "")
    const data: SpellLibraryEntry = {
      name: sp.name,
      description: sp.description ?? "",
      ...(sp.damage_type !== undefined && { damage_type: sp.damage_type }),
      ...(sp.dc !== undefined && { dc: sp.dc }),
    }
    await library.save("spell", { id: existing?.id, name: sp.name, data })
  },

  /** Load every library kind; call once at startup. */
  async load(): Promise<void> {
    await Promise.all([library.load("spell"), library.load("attack")])
  },
}

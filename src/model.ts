import LZString from "lz-string"
import { signal, computed } from "@preact/signals"
import { sum, sump, mulp } from "./utils.js"
import * as tables from "./tables.js"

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
}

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
  const abilityNames: AbilityNames[] = ["str", "dex", "con", "int", "wis", "cha"]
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
        isNum(a.mod) && isStr(a.type) && isNum(a.reach)
    ) as Attack[]
  }
  if (isArr(x.multiattacks)) {
    out.multiattacks = x.multiattacks.filter(
      (a): a is MultiAttack => isObj(a) && isStr(a.id) && isNum(a.times)
    ) as MultiAttack[]
  }
  if (isArr(x.spells)) {
    out.spells = x.spells.filter(
      (s): s is Spell => isObj(s) && isStr(s.id) && isStr(s.name) && isNum(s.times)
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

export const state = {
  STORE_CURRENT_KEY: 'LMM_Current',
  STORE_COMPENDIUM_KEY: 'LMM_Compendium',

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

  get current(): StatBlock {
    stateVersion.value
    return currentState.value
  },
  set current(v: StatBlock) {
    currentState.value = v
    stateVersion.value++
  },

  init(creature?: Partial<StatBlock>) {
    const data = creature ?? readJson<Partial<StatBlock>>(state.STORE_CURRENT_KEY)
    state.current = createCreature(data ?? {})
    state.update()
  },
  /** Load externally-supplied data (JSON import / permalink). */
  load(raw: unknown) {
    state.set(sanitize(raw))
  },
  update() {
    state.current = createCreature(state.current)
    state.save()
  },
  save() {
    localStorage.setItem(state.STORE_CURRENT_KEY, JSON.stringify(state.current))
  },

  set(data: Partial<StatBlock>) {
    state.current = mergeDeep(
      state.current,
      data
    )
    state.update()
  },
}


export const compendium = {
  load() {
    state.list = readJson<{ [key: string]: StatBlock }>(state.STORE_COMPENDIUM_KEY) ?? {}
  },

  save(sb: StatBlock) {
    state.list[sb.uid] = sb
    compendium.flush()
  },

  remove(uid: string) {
    delete state.list[uid]
    compendium.flush()
  },

  /** Drop entries stored under a stale uid (e.g. after a rename). */
  prune() {
    for (const uid of Object.keys(state.list)) {
      if (state.list[uid].uid !== uid) delete state.list[uid]
    }
    compendium.flush()
  },

  flush() {
    localStorage.setItem(state.STORE_COMPENDIUM_KEY, JSON.stringify(state.list))
  },

  reset() {
    localStorage.setItem(state.STORE_COMPENDIUM_KEY, "{}")
  },
}

function randomId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID().slice(0, 8)
  }
  return Math.random().toString(36).slice(2, 10)
}

export const attack = {
  new() {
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
  new() {
    state.set({
      spells: [...state.current.spells, {
        id: randomId(),
        times: 0,
        name: "",
      }],
    })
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

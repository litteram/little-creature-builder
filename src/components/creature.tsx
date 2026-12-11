import { html } from "htm/preact"
import { state, AbilityNames, Attack } from "../model.js"
import * as model from "../model.js"
import * as tables from "../tables.js"
import { library } from "../library.js"

import { Select, NumberField, TagField, AutoTextarea, Choice } from "./widgets.js"
import { Section, AddButton, RemoveButton } from "./sections.js"
import { formatAbilityScore, formatString } from "./utils.js"

import { ImportExport } from "./export.js"

const range = (from: number, to: number): number[] =>
  Array.from({ length: to - from }, (_, i) => from + i)

const choices = (items: readonly unknown[] | unknown[]): Choice[] =>
  items.map((i) => ({ value: String(i), label: formatString(String(i)) }))

const NameEditor = () => {
  const sb = state.current
  state.version
  return html`<input
    class="name-editor"
    type="text"
    name="name"
    placeholder="Untitled creature"
    value=${sb.name}
    onInput=${(e: any) => state.set({ name: e.target.value })}
  />`
}

const AbilityModifier = ({ mod }: { mod: AbilityNames }) => {
  const sb = state.current
  state.version
  const score = sb.ability_modifiers[mod]

  return html`<div class="ability-modifiers" key=${mod}>
    <span class="ability-modifier-stat">${mod}</span>
    <span class="ability-modifier-score">${formatAbilityScore(score)}</span>
  </div>`
}

/** Combat line: "Hit Points  22 (4d8+4)", like a paper block. */
const CombatLine = ({ title, value, sub }: { title: string; value: string | number; sub?: string }) =>
  html`<div class="property-line">
    <span class="property-title">${title}</span>
    <span class="property-value">${value}</span>
    ${sub && html`<span class="property-sub">${sub}</span>`}
  </div>`

const MultiAttacks = () => {
  const sb = state.current
  state.version
  const attackChoices: Choice[] = sb.attacks.map((atk) => ({
    value: atk.id,
    label: atk.name || "(unnamed attack)",
  }))

  return html`<div class="multiattacks">
    <div class="section-heading">
      <span>Multiattack</span>
      <${AddButton} label="+" onclick=${() => model.multiattack.new()} />
    </div>
    ${sb.multiattacks.map((atk) => html`<div class="multiattack" key=${JSON.stringify(atk)}>
      <${NumberField} label="times" min=${0} max=${8} value=${atk.times}
        onchange=${(times: number) => model.multiattack.set(atk, { times })} />
      <div class="multiattack-choice">
        <${Select} label="attack" value=${atk.id} choices=${attackChoices}
          onchange=${(val: string) => model.multiattack.set(atk, { id: val })} />
      </div>
      <${RemoveButton} onclick=${() => model.multiattack.remove(atk)} />
    </div>`)}
  </div>`
}

const AttackEditor = ({ attack }: { attack: Attack }) => {
  const dmg = model.attackDamage(attack)
  const dc = model.entryDC(state.current, attack.dc)
  return html`<div class="action-block" key=${attack.id}>
    <div class="action-head">
      <input
        class="action-name"
        name="attack"
        placeholder="Attack name"
        value=${attack.name}
        onInput=${(e: any) => model.attack.set({ ...attack, name: e.target.value })}
      />
      ${attack.name && html`<button type="button" class="save-entry" title=${"save " + attack.name + " to the action library"}
        onClick=${() => void model.libraryBridge.saveAttack(attack)}>save</button>`}
      <${RemoveButton} onclick=${() => model.attack.remove(attack)} />
    </div>

    <div class="action-description">
      <${AutoTextarea}
        placeholder="Description (hits, damage, special effects...)"
        value=${attack.description}
        oninput=${(val: string) => model.attack.set({ ...attack, description: val })}
      />
    </div>

    <div class="action-fields">
      <${NumberField} label="num" min=${1} max=${20} value=${attack.die_num}
        onchange=${(die_num: number) => model.attack.set({ ...attack, die_num })} />
      <${Select} label="die" value=${attack.die} choices=${choices(tables.dies)}
        onchange=${(die: string) => model.attack.set({ ...attack, die: die as model.Die })} />
      <${NumberField} label="mod" min=${-5} max=${25} value=${attack.mod}
        onchange=${(mod: number) => model.attack.set({ ...attack, mod })} />
      <${NumberField} label="reach" min=${0} max=${100} value=${attack.reach}
        onchange=${(reach: number) => model.attack.set({ ...attack, reach })} />
      <div class="action-damage-summary">
        ${attack.die_num}×${attack.die} ${attack.mod >= 0 ? "+" : ""}${attack.mod} · ${dmg.min}–${dmg.max}
      </div>
      <${Select} label="damage" value=${attack.type} choices=${choices(tables.damage_types)}
        className="action-damage-type"
        onchange=${(type: string) => model.attack.set({ ...attack, type: type as model.DamageType })} />
      <${Select} label="dc" value=${attack.dc ?? ""} allowFreeText
        choices=${model.abilityNames.map((a) => ({ value: a, label: a }))}
        onchange=${(val: string) => model.attack.set({ ...attack, dc: (val || undefined) as model.AbilityNames })} />
      ${dc !== undefined && html`<span class="spell-dc" title="Players beat this with their saving throw">DC ${dc}</span>`}
    </div>
  </div>`
}

/**
 * Ask which library entries to add: a checklist of the shelf, checked rows
 * are added (existing names are skipped). Returns synchronously; adds happen
 * when the dialog is confirmed.
 */
function libraryPicker(kind: "attack" | "spell") {
  const entries = library.get(kind)
  const lines = entries.map((e) => `• ${e.name}${kind === "spell" && (e.data as any).description ? " — " + (e.data as any).description : ""}`).join("\n")
  const pick = window.prompt(`Add which ${kind}s? Paste one or more names, separated by commas:\n\n${lines}`, "")
  if (pick === null) return
  for (const name of pick.split(",").map((s) => s.trim()).filter(Boolean)) {
    const entry = entries.find((e) => e.name === name)
    if (!entry) continue
    if (kind === "attack") {
      model.attack.new(entry.data as Omit<model.Attack, "id">)
    } else {
      const data = entry.data as { description?: string }
      model.spell.new({ name: entry.name, description: data.description })
    }
  }
}

const ActionsSection = () => {
  const sb = state.current
  state.version
  const libraryCount = library.get("attack").length
  return html`<${Section} title="Actions" className="actions"
    tool=${html`
      ${libraryCount > 0 && html`<${AddButton} label="+ from library"
        onclick=${() => libraryPicker("attack")} />`}
      <${AddButton} label="+ attack" onclick=${() => model.attack.new()} />`}>
    <div class="actions-block">
      ${sb.attacks.map((attack) => html`<${AttackEditor} attack=${attack} />`)}
      ${sb.attacks.length === 0 && html`<p class="empty-hint">No attacks yet.</p>`}
    </div>

    ${sb.attacks.length > 0 && html`<${MultiAttacks} />`}
  <//>`
}

const SpellEditor = ({ spell }: { spell: model.Spell }) => {
  state.version
  const sb = state.current
  const dc = model.entryDC(sb, spell.dc)
  return html`<div class="spell-block" key=${spell.id}>
    <${Select} label="casts" value=${String(spell.times)}
      choices=${[
        { value: "0", label: "at will" },
        ...range(1, 10).map((x) => ({ value: String(x), label: `${x}/day` })),
      ]}
      onchange=${(val: string) => model.spell.set(spell, { times: parseInt(val) })} />
    <div class="spell-name">
      <input
        placeholder="Spell name"
        value=${spell.name}
        onInput=${(e: any) => model.spell.set(spell, { name: e.target.value })}
      />
      ${spell.name && html`<button type="button" class="save-entry" title=${"save " + spell.name + " to the spell library"}
        onClick=${() => void model.libraryBridge.saveSpell(spell)}>save</button>`}
    </div>
    <${Select} label="damage" value=${spell.damage_type ?? ""} allowFreeText
      choices=${(tables.damage_types as readonly string[]).map((t) => ({ value: t, label: t }))}
      onchange=${(val: string) => model.spell.set(spell, { damage_type: (val || undefined) as model.DamageType })} />
    <${Select} label="dc" value=${spell.dc ?? ""} allowFreeText
      choices=${model.abilityNames.map((a) => ({ value: a, label: a }))}
      onchange=${(val: string) => model.spell.set(spell, { dc: (val || undefined) as model.AbilityNames })} />
    ${dc !== undefined && html`<span class="spell-dc" title="Players beat this with their saving throw">DC ${dc}</span>`}
    <${AutoTextarea}
      placeholder="Effect (save DC, damage, duration...)"
      value=${spell.description ?? ""}
      oninput=${(val: string) => model.spell.set(spell, { description: val })}
    />
    <${RemoveButton} onclick=${() => model.spell.remove(spell)} />
  </div>`
}

const SpellsSection = () => {
  const sb = state.current
  state.version
  const libraryCount = library.get("spell").length
  return html`<${Section} title="Spells" className="spells"
    tool=${html`
      ${libraryCount > 0 && html`<${AddButton} label="+ from library"
        onclick=${() => libraryPicker("spell")} />`}
      <${AddButton} label="+ spell" onclick=${() => model.spell.new()} />`}>
    <div class="spells-block">
      ${sb.spells.map((spell) => html`<${SpellEditor} spell=${spell} />`)}
      ${sb.spells.length === 0 && html`<p class="empty-hint">No spells.</p>`}
    </div>
  <//>`
}

const PropertyLines = () => {
  const sb = state.current
  state.version
  const props = sb.properties || {}
  const line = (label: string, key: keyof typeof props, pool: readonly string[]) =>
    html`<${TagField} key=${key} label=${label}
      values=${(props as any)[key] || []}
      choices=${pool}
      onchange=${(val: string[]) => state.set({ properties: { [key]: val } })} />`

  return html`<section class="properties">
    ${line("Damage Immunities", "damage_immunities", tables.damage_types)}
    ${line("Damage Resistances", "damage_resistances", tables.damage_types)}
    ${line("Damage Weaknesses", "damage_weaknesses", tables.damage_types)}
    ${line("Condition Immunities", "condition_immunities", tables.conditions)}
    ${line("Condition Weaknesses", "condition_weaknesses", tables.conditions)}
    ${line("Senses", "special_senses", tables.special_senses)}
    ${line("Languages", "languages", tables.languages)}
  </section>`
}

/** The paper sheet itself: everything that prints. */
export const Creature = () => {
  const sb = state.current
  state.version
  const hd = sb.hit_die

  return html`<article class="stat-block">
    <header class="sb-header">
      <${NameEditor} />
      <div class="sb-subtitle">
        ${sb.category && html`<span class="sb-category">${formatString(sb.category)}</span>`}
        ${sb.alignment && html`<span class="sb-alignment">${formatString(sb.alignment)}</span>`}
      </div>
    </header>

    <div class="sb-identity">
      <${Select} label="Level" value=${String(sb.level)}
        choices=${choices(range(-5, 36))}
        onchange=${(lvl: string) => state.set({ level: parseInt(lvl) })} />
      <${Select} label="Role" value=${sb.role} choices=${choices(Object.keys(tables.roles))}
        onchange=${(val: string) => state.set({ role: val as tables.Role })} />
      <${Select} label="Modifier" value=${sb.modifier} choices=${choices(Object.keys(tables.modifiers))}
        onchange=${(val: string) => state.set({ modifier: val as tables.Modifier })} />
      <${Select} label="Size" value=${sb.size} choices=${choices(tables.sizes)}
        onchange=${(val: string) => state.set({ size: val as keyof typeof tables.HitDies })} />
      <${Select} label="Category" value=${sb.category} choices=${choices(tables.categories)}
        allowFreeText
        onchange=${(val: string) => state.set({ category: val })} />
      <${Select} label="Alignment" value=${sb.alignment} choices=${choices(tables.alignments)}
        allowFreeText
        onchange=${(val: string) => state.set({ alignment: val })} />
    </div>

    <div class="sb-combat">
      ${CombatLine({ title: "Armor Class", value: sb.armor_class })}
      ${CombatLine({ title: "Hit Points", value: sb.hit_points, sub: `(${hd[0]}${hd[1]})` })}
      ${CombatLine({ title: "Speed", value: sb.speed + " ft" })}
      ${CombatLine({ title: "Challenge", value: sb.challenge_rating, sub: `( ${sb.experience} XP )` })}
      ${CombatLine({ title: "Damage per Action", value: sb.damage_per_action })}
    </div>

    <div class="abilities-block">
      ${(["str", "dex", "con", "int", "wis", "cha"] as AbilityNames[]).map((mod) =>
        html`<${AbilityModifier} mod=${mod} />`)}
    </div>

    <${PropertyLines} />

    <${SpellsSection} />

    <${ActionsSection} />

    <${ImportExport} sb=${sb} />
  </article>`
}
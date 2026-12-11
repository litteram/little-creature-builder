import { html } from "htm/preact"
import { signal } from "@preact/signals"
import { state, StatBlock, AbilityNames, Attack } from "./model.js"
import * as model from "./model.js"
import * as tables from "./tables.js"

import { Select, NumberField, TagField, AutoTextarea, Choice } from "./components/widgets.js"
import { Permalink } from "./components/permalink.js"

import { formatAbilityScore, formatString } from "./components/utils.js"

import { pdfStatblock } from "./pdf_statblock.js"

const range = (from: number, to: number): number[] =>
  Array.from({ length: to - from }, (_, i) => from + i)

const choices = (items: readonly unknown[] | unknown[]): Choice[] =>
  items.map((i) => ({ value: String(i), label: formatString(String(i)) }))

/** Tiny toolbar button ("+", "+ attack", ...) styled as a pen mark. */
const AddButton = ({ label, onclick }: { label: string; onclick: () => void }) =>
  html`<button type="button" class="add" onClick=${onclick}>${label}</button>`

const NameEditorComponent = () => {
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

const AbilityModifierComponent = ({ mod }: { mod: AbilityNames }) => {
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
      <button type="button" class="remove" title="remove" onClick=${() => model.multiattack.remove(atk)}>×</button>
    </div>`)}
  </div>`
}

const AttackComponent = ({ attack }: { attack: Attack }) => {
  const dmg = model.attackDamage(attack)
  return html`<div class="action-block" key=${attack.id}>
    <div class="action-head">
      <input
        class="action-name"
        name="attack"
        placeholder="Attack name"
        value=${attack.name}
        onInput=${(e: any) => model.attack.set({ ...attack, name: e.target.value })}
      />
      <button type="button" class="remove" title="remove" onClick=${() => model.attack.remove(attack)}>×</button>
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
    </div>
  </div>`
}

const ActionsBlock = () => {
  const sb = state.current
  state.version
  return html`<section class="actions">
    <div class="section-heading">
      <span>Actions</span>
      <${AddButton} label="+ attack" onclick=${() => model.attack.new()} />
    </div>
    <div class="actions-block">
      ${sb.attacks.map((attack) => html`<${AttackComponent} attack=${attack} />`)}
      ${sb.attacks.length === 0 && html`<p class="empty-hint">No attacks yet.</p>`}
    </div>

    ${sb.attacks.length > 0 && html`<${MultiAttacks} />`}
  </section>`
}

const SpellComponent = ({ spell }: { spell: model.Spell }) => {
  state.version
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
    </div>
    <button type="button" class="remove" title="remove" onClick=${() => model.spell.remove(spell)}>×</button>
  </div>`
}

const SpellsBlock = () => {
  const sb = state.current
  state.version
  return html`<section class="spells">
    <div class="section-heading">
      <span>Spells</span>
      <${AddButton} label="+ spell" onclick=${() => model.spell.new()} />
    </div>
    <div class="spells-block">
      ${sb.spells.map((spell) => html`<${SpellComponent} spell=${spell} />`)}
      ${sb.spells.length === 0 && html`<p class="empty-hint">No spells.</p>`}
    </div>
  </section>`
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

const ImportJson = () => {
  const text = signal("")
  return html`<div class="json-import-body">
    <textarea rows=${4} placeholder="paste creature JSON here" value=${text.value}
      onInput=${(e: any) => { text.value = e.target.value }} />
    <button type="button" onClick=${() => {
      try {
        state.load(JSON.parse(text.value))
        text.value = ""
      } catch (e) {
        console.error("invalid creature JSON", e)
      }
    }}>load</button>
  </div>`
}

const ExportSimpleCreature = () => {
  const sb = state.current
  state.version
  return html`<section class="export">
    <div class="export-buttons">
      <button type="button" onClick=${() => void model.compendium.save(sb)}>save to compendium</button>
      <button type="button" onClick=${() => navigator.clipboard.writeText(JSON.stringify(sb, null, 2))}>copy json</button>
      <button type="button" onClick=${() => window.print()}>print</button>
      <button type="button" onClick=${() => navigator.clipboard.writeText(pdfStatblock(sb))}>copy PDF-like text</button>
      <${Permalink} link=${model.encode(sb)} />
    </div>
    <details class="json-import">
      <summary>import from JSON</summary>
      <${ImportJson} />
    </details>
  </section>`
}

const StatBlockComponent = () => {
  const sb = state.current
  state.version
  const hd = sb.hit_die

  return html`<article class="stat-block">
    <header class="sb-header">
      <${NameEditorComponent} />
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
        html`<${AbilityModifierComponent} mod=${mod} />`)}
    </div>

    <${PropertyLines} />

    <${SpellsBlock} />

    <${ActionsBlock} />

    <${ExportSimpleCreature} />
  </article>`
}

const Compendium = () => {
  state.version
  const list = state.list

  return html`<aside class="compendium">
    <h1>List of creatures</h1>

    <div class="compendium-grid">
      ${Object.values(list).map((creature: StatBlock) => html`<div
        class="compendium-row"
        key=${creature.uid}
        onClick=${() => { window.location.hash = "/" + model.encode(creature) }}
      >
        <span class="compendium-name">${creature.name || "(unnamed)"}</span>
        <span class="compendium-meta">level ${creature.level} · ${formatString(creature.role)}</span>
        <${Permalink} link=${model.encode(creature)} />
        <button type="button" class="remove" title="remove" onClick=${(e: Event) => {
          e.stopPropagation()
          void model.compendium.remove(creature.uid)
        }}>×</button>
      </div>`)}
      ${Object.keys(list).length === 0 && html`<p class="empty-hint">Nothing saved yet.</p>`}
    </div>
  </aside>`
}

const Footer = () => html`<footer>
  <hr />
  <a href="https://git.sr.ht/~zenlor/little-creature-builder">Source</a>
  license:
  <a href="https://git.sr.ht/~zenlor/little-creature-builder/tree/main/item/LICENSE">MIT</a>
</footer>`

export const Ui = () => {
  // NOTE: no state mutation here! `state.init()` writes signals, and writing
  // during render reschedules every subscriber -> infinite re-render loop.
  // Initialisation happens in the entry point (see standalone.tsx).
  return html`<div class="little-creature-maker">
    <${StatBlockComponent} />
    <${Compendium} />
    <${Footer} />
  </div>`
}
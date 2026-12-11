import { html } from "htm/preact"
import { state, StatBlock, AbilityNames } from "./model.js"
import * as model from "./model.js"
import * as tables from "./tables.js"

import { Select, SelectLabel, SelectTag } from "./components/select.js"
import { Textarea } from "./components/textarea.js"
import { StatHex } from "./components/hexagon.js"
import { Permalink } from "./components/permalink.js"

import { formatAbilityScore, formatChoices } from "./components/utils.js"

import { pdfStatblock } from "./pdf_statblock.js"

const range = (from: number, to: number): number[] =>
  Array.from({ length: to - from }, (_, i) => from + i)

const NameEditorComponent = () => {
  const sb = state.current
  state.version
  return html`<input
    class="name-editor"
    type="text"
    name="name"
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

const BaseProperty = ({ title, value }: { title: string; value: any }) =>
  html`<div class="property-line"><b>${title}</b>: ${value}</div>`

const MultiAttacks = () => {
  const sb = state.current
  state.version
  const choices = sb.attacks.map((atk) => [atk.id, atk.name]) as [string, string][]

  return html`<div class="multiattacks">
    <h3>Multiattacks
      <button onClick=${() => sb.multiattacks.push({ id: "", times: -1 })}>new</button>
    </h3>
    ${sb.multiattacks.map((atk, key) => html`<div class="multiattack" key=${key}>
      ${Select({
        name: "times",
        label: "#",
        current: atk.times,
        choices: formatChoices(range(0, 8)),
        onchange: (val: string) => { atk.times = parseInt(val) },
      })}
      ${Select({
        name: "attack",
        label: "Attack",
        current: atk.id,
        choices,
        onchange: (val: string) => { atk.id = val },
      })}
      <span class="remove" key=${key} onClick=${() => {
        const idx = sb.multiattacks.indexOf(atk)
        if (idx >= 0) sb.multiattacks.splice(idx, 1)
      }}>Remove</span>
    </div>`)}
  </div>`
}

const AttackComponent = ({ attack }: { attack: model.Attack }) => {
  const dmg = model.attackDamage(attack)
  return html`<div class="action-block" key=${attack.id}>
    <input
      class="action-cell-wide"
      name="attack"
      placeholder="name"
      value=${attack.name}
      onChange=${(e: any) => model.attack.set({ ...attack, name: e.target.value })}
    />

    ${Textarea({
      className: "action-cell-wide",
      name: "description",
      placeholder: "description",
      value: attack.description,
      oninput: (val: string) => model.attack.set({ ...attack, description: val }),
    })}

    ${Select({
      name: "die_num",
      current: attack.die_num as string | number,
      choices: formatChoices(range(1, 21)),
      className: "action-cell",
      onchange: (die_num: string) => model.attack.set({ ...attack, die_num: parseInt(die_num) }),
    })}

    ${Select({
      name: "die",
      current: attack.die as string | number,
      choices: formatChoices(tables.dies),
      className: "action-cell",
      onchange: (die: string) => model.attack.set({ ...attack, die: die as model.Die }),
    })}

    ${Select({
      name: "mod",
      current: attack.mod.toString(),
      choices: formatChoices(range(0, 61)),
      className: "action-cell",
      onchange: (mod: string) => model.attack.set({ ...attack, mod: parseInt(mod) }),
    })}

    ${Select({
      name: "type",
      label: "Damage",
      current: attack.type as string | number,
      choices: formatChoices(tables.damage_types),
      className: "action-cell-wide",
      onchange: (type: string) => model.attack.set({ ...attack, type: type as model.DamageType }),
    })}

    ${Select({
      name: "reach",
      label: "Reach",
      current: attack.reach as string | number,
      choices: range(1, 7).map(x => [x * 5, x * 5 + " ft."]) as [number, string][],
      className: "action-cell-wide",
      onchange: (reach: string) => model.attack.set({ ...attack, reach: parseInt(reach) }),
    })}

    <div class="action-cell">max: <b>${dmg.max}</b></div>
    <div class="action-cell">avg: <b>${dmg.avg}</b></div>
    <div class="action-cell">min: <b>${dmg.min}</b></div>

    <span class="remove" onClick=${() => model.attack.remove(attack)}>remove</span>
  </div>`
}

const ActionsBlock = () => {
  const sb = state.current
  state.version
  return html`<div class="actions">
    <h3>Actions
      <button onClick=${() => model.attack.new()}>new</button>
    </h3>
    <div class="actions-block">
      ${sb.attacks.map((attack) => AttackComponent({ attack }))}
    </div>

    ${sb.attacks.length ? MultiAttacks() : null}
  </div>`
}

const SpellComponent = ({ spell }: { spell: model.Spell }) => {
  state.version
  return html`<div class="spell-block">
    ${Select({
      name: spell.name,
      current: spell.times,
      choices: [
        [0, "at will"],
        ...range(1, 10).map((x) => [x, `${x}/day`]) as [number, string][],
      ],
      label: "Casts",
      id: spell.id,
      onchange: (val: string) => {
        spell.times = parseInt(val)
        model.spell.sort()
      },
    })}
    <input
      placeholder="Spell name"
      value=${spell.name}
      onChange=${(e: any) => {
        spell.name = e.target.value
        model.state.update()
      }}
      onBlur=${() => model.spell.sort()}
    />
    <span class="remove" onClick=${() => model.spell.remove(spell)}>remove</span>
  </div>`
}

const SpellsBlock = () => {
  const sb = state.current
  state.version
  return html`<div class="property-block">
    <h3>Spells
      <button onClick=${() => model.spell.new()}>new</button>
    </h3>
    <div class="spells-block">
      ${sb.spells.map((spell) => SpellComponent({ spell }))}
    </div>
  </div>`
}

const PropertyLines = () => {
  const sb = state.current
  state.version
  const props = sb.properties || {}
  const line = (label: string, name: string, choices: readonly string[], key: string) =>
    html`<div class="property-line">
      ${SelectTag({
        label,
        name,
        choices,
        selected: (props as any)[key] || [],
        onchange: (val: string[]) => state.set({ properties: { [key]: val } }),
      })}
    </div>`

  return [
    line("Damage Immunities", "damage-immunities", tables.damage_types, "damage_immunities"),
    line("Damage Resistances", "damage-resistances", tables.damage_types, "damage_resistances"),
    line("Damage Weaknesses", "damage-weaknesses", tables.damage_types, "damage_weaknesses"),
    line("Condition Immunities", "condition-immunities", tables.conditions, "condition_immunities"),
    line("Condition Weaknesses", "condition-weaknesses", tables.conditions, "condition_weaknesses"),
    line("Senses", "senses", tables.special_senses, "special_senses"),
    line("Languages", "languages", tables.languages, "languages"),
  ]
}

const ExportSimpleCreature = () => {
  const sb = state.current
  state.version
  const currentJson = JSON.stringify(sb)
  const copyText = JSON.stringify(sb, null, 2)
  return html`<div class="actions">
    <button onClick=${(e: Event) => {
      e.preventDefault()
      model.compendium.save(sb)
    }}>save to compendium</button>

    <input id="littleCreatureJSON" type="text" value=${currentJson} />

    <button onClick=${() => navigator.clipboard.writeText(copyText)}>copy json to clipboard</button>

    <button onClick=${() => {
      const val = (document.getElementById("littleCreatureJSON") as HTMLInputElement).value
      try {
        state.load(JSON.parse(val))
      } catch (e) {
        console.error("invalid creature JSON", e)
      }
    }}>import from JSON</button>

    <button onClick=${() => navigator.clipboard.writeText(pdfStatblock(sb))}>Copy PDF-like stat block</button>

    ${Permalink({ link: model.encode(sb) })}
  </div>`
}

const StatBlockComponent = () => {
  const sb = state.current
  state.version

  return html`<div class="stat-block">
    <div class="crc">${sb.uid}</div>
    <hr />
    <h1>${NameEditorComponent()}</h1>

    <div class="grid-6">
      ${SelectLabel({
        name: "level",
        label: "Level",
        current: sb.level.toString(),
        choices: formatChoices(range(-5, 36).map(i => i.toString())),
        onchange: (lvl: string) => state.set({ level: parseInt(lvl) }),
      })}

      ${SelectLabel({
        name: "role",
        label: "Role",
        current: sb.role,
        choices: formatChoices(Object.keys(tables.roles)),
        onchange: (val: string) => state.set({ role: val as tables.Role }),
      })}

      ${SelectLabel({
        name: "modifier",
        label: "Modifier",
        current: sb.modifier,
        choices: formatChoices(Object.keys(tables.modifiers)),
        onchange: (val: string) => state.set({ modifier: val as tables.Modifier }),
      })}

      ${SelectLabel({
        name: "size",
        label: "Size",
        current: sb.size,
        choices: formatChoices(tables.sizes),
        onchange: (val: string) => state.set({ size: val as keyof typeof tables.HitDies }),
      })}

      ${SelectLabel({
        name: "category",
        label: "Category",
        current: sb.category,
        choices: formatChoices(tables.categories),
        onchange: (val: string) => state.set({ category: val }),
      })}

      ${SelectLabel({
        name: "alignment",
        label: "Alignment",
        current: sb.alignment,
        choices: formatChoices(tables.alignments),
        onchange: (val: string) => state.set({ alignment: val }),
      })}
    </div>

    <hr />

    <div class="base-properties">
      <div>
        ${BaseProperty({ title: "Hit Points", value: sb.hit_points })}
        ${BaseProperty({ title: "Armor Class", value: sb.armor_class })}
        ${BaseProperty({ title: "Speed", value: sb.speed + " ft" })}
        ${BaseProperty({ title: "Challenge", value: sb.challenge_rating + " ( " + sb.experience + " ) " })}
        ${BaseProperty({ title: "Damage per Action", value: sb.damage_per_action })}
      </div>
      ${StatHex({ score: Object.values(sb.ability_modifiers).map(model.modToAbilityScore) })}
    </div>

    <hr />
    <div class="abilities-block">
      ${(["str", "dex", "con", "int", "wis", "cha"] as AbilityNames[]).map((mod) => AbilityModifierComponent({ mod }))}
    </div>

    <hr />
    ${PropertyLines()}

    <hr />
    ${SpellsBlock()}

    <hr />
    ${ActionsBlock()}

    <hr />
    ${ExportSimpleCreature()}
  </div>`
}

const Compendium = () => {
  state.version
  const list = state.list

  return html`<div class="compendium">
    <h1>List of creatures</h1>

    <div>
      <div class="compendium-header">
        <div class="compendium-cell">uid</div>
        <div class="compendium-cell">name</div>
        <div class="compendium-cell">level</div>
        <div class="compendium-cell">role</div>
        <div class="compendium-cell">modifier</div>
      </div>
      ${Object.values(list).map((creature: StatBlock) => html`<div
        class="compendium-row"
        key=${creature.uid}
        onClick=${() => { window.location.hash = "/" + model.encode(creature) }}
      >
        <div class="compendium-cell">${creature.uid}</div>
        <div class="compendium-cell">${creature.name}</div>
        <div class="compendium-cell">${creature.level}</div>
        <div class="compendium-cell">${creature.role}</div>
        <div class="compendium-cell">${creature.modifier}</div>
        <div class="compendium-cell">${Permalink({ link: model.encode(creature) })}</div>
        <div class="compendium-cell remove" onClick=${(e: Event) => {
          e.stopPropagation()
          model.compendium.remove(creature.uid)
        }}>x</div>
      </div>`)}
    </div>
  </div>`
}

const Footer = () => html`<footer>
  <hr />
  <a href="https://git.sr.ht/~zenlor/little-creature-builder">Source</a>
  license:
  <a href="https://git.sr.ht/~zenlor/little-creature-builder/tree/main/item/LICENSE">MIT</a>
</footer>`

export const Ui = () => {
  // NOTE: no state mutation here! `state.init()` writes signals, and writing
  // during render reschedules every subscriber -> infinite re-render loop
  // (compress called thousands of times via the compendium permalinks).
  // Initialisation happens in the entry point (see standalone.tsx).
  return html`<div class="little-creature-maker">
    ${StatBlockComponent()}
    ${Compendium()}
    ${Footer()}
  </div>`
}
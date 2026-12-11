/**
 * Library shelves: the reusable spells and actions, shared across every
 * creature. Entries are saved from a creature's sheet; here they can be
 * renamed, edited, or dropped for good.
 */

import { html } from "htm/preact"
import * as tables from "../tables.js"
import * as model from "../model.js"
import { library, libraryVersion, type LibraryEntry } from "../library.js"
import { RemoveButton } from "./sections.js"
import { Select } from "./widgets.js"

const AttackRow = ({ entry }: { entry: LibraryEntry }) => {
  const data = entry.data as Omit<model.Attack, "id">
  return html`<div class="lib-row" key=${entry.id}>
    <input
      class="lib-name"
      placeholder="Name"
      value=${entry.name}
      onInput=${(e: any) => void model.libraryBridge.saveAttack({
        ...data, id: entry.id, name: e.target.value,
      } as model.Attack)}
    />
    <span class="lib-detail">
      ${data.die_num ?? 1}×${data.die ?? "d4"}${data.mod ? (data.mod > 0 ? "+" : "") + data.mod : ""}
      · reach ${data.reach ?? 5} ft · ${data.type ?? "slashing"}
    </span>
    ${data.description && html`<span class="lib-effect">${data.description}</span>`}
    <${RemoveButton} onclick=${() => void library.remove("attack", entry.id)} />
  </div>`
}

const SpellRow = ({ entry }: { entry: LibraryEntry }) => {
  const data = entry.data as model.SpellLibraryEntry
  const save = (patch: Partial<model.SpellLibraryEntry>) =>
    void model.libraryBridge.saveSpell({
      id: entry.id, times: 0, name: entry.name, description: data.description,
      damage_type: data.damage_type, dc: data.dc, ...patch,
    } as model.Spell)
  return html`<div class="lib-row" key=${entry.id}>
    <input
      class="lib-name"
      placeholder="Name"
      value=${entry.name}
      onInput=${(e: any) => save({ name: e.target.value })}
    />
    <input
      class="lib-effect"
      placeholder="Effect..."
      value=${data.description ?? ""}
      onInput=${(e: any) => save({ description: e.target.value })}
    />
    <${Select} label="damage" value=${data.damage_type ?? ""} allowFreeText
      choices=${(tables.damage_types as readonly string[]).map((t) => ({ value: t, label: t }))}
      onchange=${(val: string) => save({ damage_type: (val || undefined) as model.DamageType })} />
    <${Select} label="dc" value=${data.dc ?? ""} allowFreeText
      choices=${model.abilityNames.map((a) => ({ value: a, label: a }))}
      onchange=${(val: string) => save({ dc: (val || undefined) as model.AbilityNames })} />
    <${RemoveButton} onclick=${() => void library.remove("spell", entry.id)} />
  </div>`
}

export const LibraryShelf = () => {
  libraryVersion()
  const spells = library.get("spell")
  const attacks = library.get("attack")
  if (spells.length === 0 && attacks.length === 0) return null

  return html`<nav class="compendium library">
    <h2>Library</h2>

    ${attacks.length > 0 && html`
      <h3>Actions</h3>
      <div class="compendium-list">
        ${attacks.map((entry) => html`<${AttackRow} entry=${entry} />`)}
      </div>`}

    ${spells.length > 0 && html`
      <h3>Spells</h3>
      <div class="compendium-list">
        ${spells.map((entry) => html`<${SpellRow} entry=${entry} />`)}
      </div>`}
  </nav>`
}
/**
 * Library shelves: the reusable spells and actions, shared across every
 * creature. Entries are saved from a creature's sheet; here they can be
 * renamed, edited, or dropped for good.
 */

import { html } from "htm/preact"
import * as model from "../model.js"
import { library, libraryVersion, type LibraryEntry } from "../library.js"
import { RemoveButton } from "./sections.js"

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
  const data = entry.data as { description?: string }
  return html`<div class="lib-row" key=${entry.id}>
    <input
      class="lib-name"
      placeholder="Name"
      value=${entry.name}
      onInput=${(e: any) => void model.libraryBridge.saveSpell({
        id: entry.id, times: 0, name: e.target.value, description: data.description,
      })}
    />
    <input
      class="lib-effect"
      placeholder="Effect..."
      value=${data.description ?? ""}
      onInput=${(e: any) => void model.libraryBridge.saveSpell({
        id: entry.id, times: 0, name: entry.name, description: e.target.value,
      })}
    />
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
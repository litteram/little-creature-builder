import { html } from "htm/preact"
import { state, StatBlock } from "../model.js"
import * as model from "../model.js"
import { Permalink } from "./permalink.js"
import { RemoveButton } from "./sections.js"
import { formatString } from "./utils.js"

/** The saved-creatures shelf, below the paper. */
export const Compendium = () => {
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
        <${RemoveButton} title=${"remove " + creature.name} onclick=${(e: Event) => {
          e.stopPropagation()
          void model.compendium.remove(creature.uid)
        }} />
      </div>`)}
      ${Object.keys(list).length === 0 && html`<p class="empty-hint">Nothing saved yet.</p>`}
    </div>
  </aside>`
}
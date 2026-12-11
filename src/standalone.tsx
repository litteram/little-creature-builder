import { render } from "preact"
import { html } from "htm/preact"
import { Ui } from "./ui.js"
import * as model from "./model.js"

/**
 * Hash routing: "/<lz-string-permalink>" loads that creature, "/" is the
 * default editor. No router library — this is two routes. The stylesheet is
 * linked from index.html (built by `npm run css`).
 */
async function route() {
  const match = window.location.hash.match(/^#\/(.+)$/)
  let creature: Partial<model.StatBlock> | undefined
  if (match) {
    try {
      creature = model.sanitize(model.decode(match[1]))
    } catch (e) {
      console.error("bad permalink", e)
    }
  }

  await model.migrateFromLocalStorage()

  if (!creature) creature = await model.compendium.loadCurrent()

  // Init before render: state.init() writes signals, which must not happen
  // during the render pass (that would loop forever).
  model.state.init(creature)
  render(html`<${Ui} />`, document.body)

  // Compendium list fills in asynchronously; Ui re-renders via signals.
  model.compendium.load().then(() => model.compendium.prune())
    .catch((e) => console.error("compendium load failed", e))
  model.libraryBridge.load().catch((e) => console.error("library load failed", e))
}

window.addEventListener("hashchange", route)
void route()
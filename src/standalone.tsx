import { render } from "preact"
import { html } from "htm/preact"
import { Ui } from "./ui.js"
import * as model from "./model.js"

/**
 * Hash routing: "/<lz-string-permalink>" loads that creature, "/" is the
 * default editor. No router library — this is two routes. The stylesheet is
 * linked from index.html (built by `npm run css`).
 */
function route() {
  const match = window.location.hash.match(/^#\/(.+)$/)
  let creature: Partial<model.StatBlock> | undefined
  if (match) {
    try {
      creature = model.sanitize(model.decode(match[1]))
    } catch (e) {
      console.error("bad permalink", e)
    }
  }
  model.compendium.prune()
  // Init before render: state.init() writes signals, which must not happen
  // during the render pass (that would loop forever).
  model.state.init(creature)
  render(html`<${Ui} />`, document.body)
}

window.addEventListener("hashchange", route)
route()
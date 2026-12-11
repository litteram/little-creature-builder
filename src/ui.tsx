import { html } from "htm/preact"
import { Creature } from "./components/creature.js"
import { Compendium } from "./components/compendium.js"
import { LibraryShelf } from "./components/library.js"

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
    <${Creature} />
    <${Compendium} />
    <${LibraryShelf} />
    <${Footer} />
  </div>`
}
import { html } from "htm/preact"
import { signal } from "@preact/signals"
import * as model from "../model.js"
import { pdfStatblock } from "../pdf_statblock.js"
import { Permalink } from "./permalink.js"

const ImportJson = () => {
  const text = signal("")
  return html`<div class="json-import-body">
    <textarea rows=${4} placeholder="paste creature JSON here" value=${text.value}
      onInput=${(e: any) => { text.value = e.target.value }} />
    <button type="button" onClick=${() => {
      try {
        model.state.load(JSON.parse(text.value))
        text.value = ""
      } catch (e) {
        console.error("invalid creature JSON", e)
      }
    }}>load</button>
  </div>`
}

/** Save/export tools, printed nowhere (hidden in @media print). */
export const ImportExport = ({ sb }: { sb: model.StatBlock }) => html`<section class="export">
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
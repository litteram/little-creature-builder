import { html } from "htm/preact"
import { formatChoices } from "./utils.js"

interface SelectAttrs {
  name: string
  label?: string
  current: string | number
  choices: [string | number, string][]
  onchange: (val: string) => void
  className?: string
  id?: string
}

export const Select = ({ name, label, current, choices, onchange, className, id }: SelectAttrs) => {
  const idx = choices.map(i => String(i[0])).indexOf(String(current))
  // idx < 0 (unknown value): no option is selected, so the browser shows the
  // disabled placeholder (or the first choice) instead of firing a spurious
  // change to NaN-ish state.
  const currentStr = idx < 0 ? "\u0000none" : String(choices[idx][0])

  return html`<select
    class=${className}
    id=${id}
    name=${name}
    onChange=${(e: any) => onchange(e.target.value)}
  >
    ${label && html`<option value="_label" disabled selected=${currentStr === "\u0000none"}>${label}</option>`}
    ${choices.map(([value, text]) =>
      html`<option value=${String(value)} selected=${String(value) === currentStr}>${text}</option>`)}
  </select>`
}

interface SelectLabelAttrs {
  name: string
  label: string
  current: string | number
  choices: [string | number, string][]
  onchange: (val: string) => void
}

export const SelectLabel = (attrs: SelectLabelAttrs) =>
  html`<div class="select-block">
    <label>${attrs.label}</label>
    ${Select(attrs)}
  </div>`

interface SelectTagAttrs {
  label: string
  name: string
  choices: string[] | readonly string[]
  selected: string[]
  onchange: (s: string[]) => void
}

export const SelectTag = ({ label, name, choices, selected, onchange }: SelectTagAttrs) => {
  const items = choices.filter((i: string) => selected.indexOf(i) < 0).map(i => i.toString())

  return html`<div>
    ${Select({
      name,
      label,
      current: "",
      choices: formatChoices(items) as [string | number, string][],
      className: "select-tag-component",
      onchange: (val: string) => onchange(selected.concat(val)),
    })}
    <span class="tags">
      ${selected.map((tag) =>
        html`<span class="tag" onClick=${(e: Event) => {
          e.preventDefault()
          onchange(selected.filter(x => x !== tag))
        }}>${tag}</span>`)}
    </span>
  </div>`
}
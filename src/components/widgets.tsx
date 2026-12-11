import { html } from "htm/preact"
import { useState, useEffect, useRef } from "preact/hooks"

/**
 * Paper-style form widgets: a small caps label plus a borderless input that
 * only shows a dotted rule until focused. Native inputs/selects are used for
 * click/keyboard/a11y; the value is synced through refs because preact does
 * not apply `value`/`selected` props to native DOM elements.
 */

export interface Choice {
  value: string
  label: string
}

/** Sync a ref'd input/select with state after every render (no user typing). */
function useRefValue<T extends HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
  value: string | number,
  apply?: (el: T) => void,
) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (el && el.value !== String(value)) {
      el.value = String(value)
      apply?.(el)
    }
  })
  return ref
}

interface SelectAttrs {
  label: string
  value: string
  choices: Choice[]
  onchange: (val: string) => void
  /** Offer free typing with completion instead of a fixed list. */
  allowFreeText?: boolean
  className?: string
}

export const Select = ({ label, value, choices, onchange, allowFreeText, className }: SelectAttrs) => {
  const listId = "dl-" + label.replace(/\W+/g, "-").toLowerCase()
  const known = choices.some((c) => c.value === value)

  const selectRef = useRefValue<HTMLSelectElement>(value, (el) => {
    // keep the select's value in sync without firing change
    el.value = value
  })
  const inputRef = useRefValue<HTMLInputElement>(value)

  return html`<label class=${"field" + (className ? " " + className : "")}>
    <span class="field-label">${label}</span>
    ${allowFreeText
      ? html`<input
          ref=${inputRef}
          class="field-input"
          type="text"
          list=${known || value === "" ? listId : undefined}
          placeholder="..."
          onInput=${(e: any) => onchange(e.target.value)}
        />`
      : html`<select
          ref=${selectRef}
          class="field-input"
          onChange=${(e: any) => onchange(e.target.value)}
        >
          ${!known && value !== "" ? html`<option value=${value}>${value}</option>` : null}
          ${choices.map((c) => html`<option value=${c.value}>${c.label}</option>`)}
        </select>`}
    ${allowFreeText && html`<datalist id=${listId}>
      ${choices.map((c) => html`<option value=${c.value}>${c.label}</option>`)}
    </datalist>`}
  </label>`
}

/** Numeric field: label + type=number input, clamped to [min,max]. */
interface NumberAttrs {
  label: string
  value: number
  onchange: (val: number) => void
  min?: number
  max?: number
  className?: string
}

export const NumberField = ({ label, value, onchange, min, max, className }: NumberAttrs) => {
  const ref = useRefValue<HTMLInputElement>(value)
  return html`<label class=${"field" + (className ? " " + className : "")}>
    <span class="field-label">${label}</span>
    <input
      ref=${ref}
      class="field-input"
      type="number"
      inputmode="numeric"
      min=${min}
      max=${max}
      onChange=${(e: any) => {
        let n = parseInt(e.target.value, 10)
        if (Number.isNaN(n)) n = min ?? 0
        if (min !== undefined && n < min) n = min
        if (max !== undefined && n > max) n = max
        onchange(n)
      }}
    />
  </label>`
}

/**
 * Multi-value tag field: the value renders as removable chips; typing filters
 * the suggestion list; Enter/comma commits. Suggestions exclude what is
 * already picked. Free text is allowed (Enter commits it) so unusual
 * immunities/languages still work.
 */
interface TagAttrs {
  label: string
  values: string[]
  choices: readonly string[] | string[]
  onchange: (vals: string[]) => void
  className?: string
}

export const TagField = ({ label, values, choices, onchange, className }: TagAttrs) => {
  const [draft, setDraft] = useState("")
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listId = "tl-" + label.replace(/\W+/g, "-").toLowerCase()

  const query = draft.trim().toLowerCase()
  const suggestions = choices.filter(
    (c) => !values.includes(c) && (query === "" || c.toLowerCase().includes(query)),
  )

  const commit = (val: string) => {
    const v = val.trim()
    if (v && !values.includes(v)) onchange([...values, v])
    setDraft("")
    setOpen(false)
  }

  // close suggestion popup on outside click
  useEffect(() => {
    if (!open) return
    const away = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", away)
    return () => document.removeEventListener("mousedown", away)
  }, [open])

  return html`<div class=${"field tagfield" + (className ? " " + className : "")} ref=${ref}>
    <span class="field-label">${label}</span>
    <span class="tagfield-values">
      ${values.map((v) => html`<button
        type="button"
        class="tag"
        title=${"remove " + v}
        onClick=${() => onchange(values.filter((x) => x !== v))}
      >${v}</button>`)}
      <input
        ref=${inputRef}
        class="field-input tagfield-input"
        type="text"
        list=${listId}
        value=${draft}
        placeholder=${values.length ? "" : "..."}
        onFocus=${() => setOpen(true)}
        onInput=${(e: any) => { setDraft(e.target.value); setOpen(true) }}
        onKeyDown=${(e: any) => {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault()
            commit(draft)
          } else if (e.key === "Backspace" && draft === "" && values.length) {
            onchange(values.slice(0, -1))
          } else if (e.key === "Escape") {
            setOpen(false)
          }
        }}
      />
      <datalist id=${listId}>
        ${suggestions.map((c) => html`<option value=${c}>${c}</option>`)}
      </datalist>
      ${open && suggestions.length > 0 && html`<ul class="tagfield-suggestions">
        ${suggestions.slice(0, 12).map((c) => html`<li
          onMouseDown=${(e: Event) => { e.preventDefault(); commit(c) }}
        >${c}</li>`)}
      </ul>`}
    </span>
  </div>`
}

/** Textarea that grows with its content (rows start at 1). */
interface AreaAttrs {
  value: string
  oninput: (val: string) => void
  placeholder?: string
  className?: string
}

export const AutoTextarea = ({ value, oninput, placeholder, className }: AreaAttrs) => {
  const ref = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    const el = ref.current
    if (el) {
      if (el.value !== value) el.value = value
      el.style.height = "auto"
      el.style.height = el.scrollHeight + "px"
    }
  }, [value])

  return html`<textarea
    ref=${ref}
    class=${"field-input autotextarea" + (className ? " " + className : "")}
    rows=${1}
    placeholder=${placeholder}
    onInput=${(e: any) => oninput(e.target.value)}
  />`
}
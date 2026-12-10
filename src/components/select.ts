import m from 'mithril'

import { el } from './elements.js'

interface OptionAttrs {
  value: string
  disabled?: boolean
}

const OptionComponent: m.Component<OptionAttrs> = {
  view({ attrs: { value, disabled }, children }) {
    return m(el.option, {
      key: value,
      value,
      disabled,
    }, children)
  },
}


interface Attrs {
  name: string
  current: string | number
  choices: [string | number, string][]
  onchange: (t: string) => void
  preventDefault?: boolean
  label?: string
  style?: string
  id?: string
}

export const Select: m.Component<Attrs> = {
  view({ attrs: { name, current, choices, onchange, preventDefault, label, style, id } }) {
    const idx = choices.map(i => String(i[0])).indexOf(String(current))
    // +1 skips the placeholder option; -1 (unknown value) must NOT select the
    // disabled placeholder, which would fire onchange("_label") => NaN state.
    const selectedIndex = idx < 0 ? 0 : idx + 1

    return m(
      el.select + (style || ""),
      {
        id,
        key: id,
        name,
        selectedIndex,
        onchange(e: Event) {
          if (preventDefault) e.preventDefault()
          onchange((e.target as HTMLSelectElement).value)
        },
      },
      m(OptionComponent, {
        value: '_label',
        disabled: true,
      }, label),

      ...choices.map(
        (choice) => m(OptionComponent, { value: String(choice[0]) }, choice[1])),
    )
  },
}

export const SelectLabel: m.Component<Attrs> & { nextId: number } = {
  nextId: 0,
  view(vnode) {
    // Deterministic, collision-free id: select-blocks carry no key of their
    // own, so Math.random() ids both churn on redraw and can collide.
    const id = "sl-" + (SelectLabel.nextId++)
    return m(el.select_block,
      m(el.label, { for: id }, vnode.attrs.label),
      m(Select, { id, ...vnode.attrs }))
  },
}

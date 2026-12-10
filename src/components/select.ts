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
    const selectedIndex = choices.map(i => String(i[0])).indexOf(String(current)) + 1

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

export const SelectLabel: m.Component<Attrs> = {
  view(vnode) {
    const id = Math.random().toString(36).slice(6)
    return m(el.select_block,
      m(el.label, { for: id }, vnode.attrs.label),
      m(Select, { id, ...vnode.attrs }))
  }
}

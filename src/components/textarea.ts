import m from "mithril"
import { el } from "./elements.js"

interface Attrs {
  name: string
  value: string
  placeholder: string
  oninput: (x: string) => void
  style?: string
}

export const Textarea: m.Component<Attrs> = {
  view({ attrs: { name, placeholder, value, oninput, style } }) {
    return m(el.textarea + (style || ""), {
      name,
      placeholder,
      oninput(e: Event) {
        const value = (e.target as HTMLTextAreaElement).value
        oninput(value)
      }
    }, value)
  },
}

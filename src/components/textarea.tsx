import { html } from "htm/preact"

interface Attrs {
  name: string
  value: string
  placeholder: string
  oninput: (x: string) => void
  className?: string
}

export const Textarea = ({ name, placeholder, value, oninput, className }: Attrs) =>
  html`<textarea
    class=${className}
    name=${name}
    placeholder=${placeholder}
    value=${value}
    onInput=${(e: any) => oninput(e.target.value)}
  />`
import { html } from "htm/preact"
import type { JSX } from "preact"

/** A section with its small-caps heading and an optional trailing tool. */
export const Section = ({ title, tool, className, children }: {
  title: string
  tool?: JSX.Element
  className?: string
  children: JSX.Element
}) =>
  html`<section class=${className}>
    <div class="section-heading">
      <span>${title}</span>
      ${tool}
    </div>
    ${children}
  </section>`

/** Tiny toolbar button ("+", "+ attack", ...) styled as a pen mark. */
export const AddButton = ({ label, onclick }: { label: string; onclick: () => void }) =>
  html`<button type="button" class="add" onClick=${onclick}>${label}</button>`

/** The standard remove affordance (×). */
export const RemoveButton = ({ onclick, title = "remove" }: {
  onclick: (e: Event) => void
  title?: string
}) =>
  html`<button type="button" class="remove" title=${title} onClick=${onclick}>×</button>`
import { html } from "htm/preact"

export const Permalink = ({ link }: { link: string }) =>
  html`<a class="permalink" href=${"#/" + link}>Permalink</a>`
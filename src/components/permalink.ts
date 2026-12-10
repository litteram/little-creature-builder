import m from "mithril"

export const Permalink: m.Component<{ link: string }> = {
  view({ attrs: { link } }) {
    return m(m.route.Link, {
      href: "/" + link,
      class: "permalink",
    }, "Permalink")
  }
}

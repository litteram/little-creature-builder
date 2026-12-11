import { describe, it } from "node:test"
import assert from "node:assert/strict"
import { render } from "preact-render-to-string"
import { html } from "htm/preact"

// The UI renders without a DOM: these smoke tests catch broken components,
// missing imports and signal misuse in the preact/htm rewrite.
const store = new Map<string, string>()
;(globalThis as any).localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
  removeItem: (k: string) => void store.delete(k),
}

const { Ui } = await import("../src/ui.js")
const model = await import("../src/model.js")

describe("state reactivity", () => {
  it("does not bump version when reading state (no render-loop risk)", () => {
    model.state.init()
    const before = model.state.version
    // Simulates a render pass: components read state repeatedly.
    for (let i = 0; i < 10; i++) {
      void model.state.current
      void model.state.list
    }
    assert.equal(model.state.version, before,
      "reading state must not write signals, or renders reschedule forever")
  })

  it("Ui render does not mutate state", () => {
    model.state.init()
    const before = model.state.version
    render(html`<${Ui} />`)
    assert.equal(model.state.version, before,
      "Ui render must be side-effect free (state.init used to run here)")
  })
})

describe("UI render", () => {
  it("renders the default editor", () => {
    model.state.init()
    const out = render(html`<${Ui} />`)
    assert.match(out, /stat-block/)
    assert.match(out, /List of creatures/)
    assert.match(out, /Source/)
  })

  it("renders a creature decoded from a permalink", () => {
    model.state.init()
    const creature = JSON.parse(JSON.stringify(model.state.current))
    const partial = model.sanitize(creature)
    model.state.load(partial)
    const out = render(html`<${Ui} />`)
    assert.match(out, /stat-block/)
    assert.ok(model.state.current)
  })

  it("renders with spell and attack blocks", () => {
    model.state.init()
    model.attack.new()
    model.spell.new()
    const out = render(html`<${Ui} />`)
    assert.match(out, /Actions/)
    assert.match(out, /Spell/)
  })
})
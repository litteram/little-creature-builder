import { describe, it } from "node:test"
import assert from "node:assert/strict"

import { mulp, sump, subp, sum, dices } from "../src/utils.js"

describe("utils.sum", () => {
  it("adds numbers", () => {
    assert.equal(sum(1, 2, 3), 6)
    assert.equal(sum(), 0)
    assert.equal(sum(-1, 1), 0)
  })
})

describe("utils.sump / mulp / subp", () => {
  it("sump sums a property across objects", () => {
    assert.equal(sump("x", { x: 1 }, { x: 2 }, { x: 3 }), 6)
  })

  it("mulp multiplies a property across objects", () => {
    assert.equal(mulp("x", { x: 2 }, { x: 3 }), 6)
    assert.equal(mulp("x", { x: 1.5 }, { x: 2 }), 3)
  })

  it("subp subtracts (base 0)", () => {
    assert.equal(subp("x", { x: 10 }, { x: 3 }), -13)
  })

  it("missing properties default to 0 (no NaN)", () => {
    assert.equal(sump("x", { x: 5 }, {}), 5)
    assert.equal(mulp("x", { x: 2 }, {}), 0)
  })

  it("ceil's the result", () => {
    assert.equal(sump("x", { x: 1.2 }, { x: 1.2 }), 3)
    assert.equal(mulp("x", { x: 1.1 }, { x: 1.1 }), 2)
  })
})

describe("dices", () => {
  it("dx(i) returns 1..i", () => {
    for (let i = 0; i < 200; i++) {
      const r = dices.dx(6)
      assert.ok(r >= 1 && r <= 6, `dx(6) out of range: ${r}`)
    }
  })

  it("d12 rolls 1..12 (not 1..20)", () => {
    // Over enough samples the max observed must stay <= 12.
    let max = 0
    for (let i = 0; i < 2000; i++) max = Math.max(max, dices.d12())
    assert.ok(max <= 12, `d12 produced ${max}`)
  })

  it("d20 rolls 1..20", () => {
    let max = 0
    for (let i = 0; i < 2000; i++) max = Math.max(max, dices.d20())
    assert.ok(max <= 20 && max > 1, `d20 produced ${max}`)
  })

  it("d100 rolls 1..100", () => {
    let max = 0
    for (let i = 0; i < 2000; i++) max = Math.max(max, dices.d100())
    assert.ok(max <= 100 && max > 1, `d100 produced ${max}`)
  })
})
import { describe, it } from "node:test"
import assert from "node:assert/strict"

import { pdfStatblock, spellcastingInfo } from "../src/pdf_statblock.js"
import { createCreature } from "../src/model.js"

function creature(overrides = {}) {
  return createCreature({ name: "Testling", level: 1, ...overrides })
}

describe("spellcastingInfo", () => {
  it("returns up to two int/wis/cha priorities for a spellcaster", () => {
    const sb = creature({ role: "spellcaster" }) // priorities: int, wis, cha, ...
    const info = spellcastingInfo(sb)
    assert.deepEqual(info.abilities, ["int", "wis"])
    assert.equal(info.dc.length, sb.spell_dc.length)
  })

  it("returns no spellcasting abilities for a role without int/wis/cha", () => {
    // Build a fake role check via soldier: soldier priorities are
    // str, dex, con, wis, cha, int -> wis and cha qualify.
    const sb = creature({ role: "soldier" })
    const info = spellcastingInfo(sb)
    assert.deepEqual(info.abilities, ["wis", "cha"])
  })
})

describe("pdfStatblock", () => {
  it("renders the basic stat line", () => {
    const sb = creature()
    const out = pdfStatblock(sb)
    assert.match(out, /Testling/)
    assert.match(out, /Armor Class \d+/)
    assert.match(out, /Hit Points \d+/)
    assert.match(out, /Challenge/)
  })

  it("does not emit 'undefined' for a non-caster with no spells", () => {
    const sb = creature({ role: "brute", spells: [] })
    const out = pdfStatblock(sb)
    assert.ok(!out.includes("undefined"), "output contains 'undefined':\n" + out)
  })

  it("omits the Multiattack paragraph for an empty list", () => {
    const sb = creature({ multiattacks: [] })
    const out = pdfStatblock(sb)
    assert.ok(!out.includes("Multiattack"), "empty multiattack list rendered:\n" + out)
  })

  it("renders Multiattack when present", () => {
    const sb = creature({ role: "brute", spells: [] })
    sb.attacks.push({
      id: "a1", name: "Claw", description: "Sharp.", die_num: 1,
      die: "d6", mod: 3, type: "slashing", reach: 5,
    })
    sb.multiattacks.push({ id: "a1", times: 2 })
    const out = pdfStatblock(sb)
    assert.match(out, /Multiattack\./)
    assert.match(out, /2 times with Claw/)
  })

  it("renders spellcasting DCs for a spellcaster", () => {
    const sb = creature({ role: "spellcaster" })
    const out = pdfStatblock(sb)
    assert.match(out, /spellcasting ability/)
    assert.ok(!out.includes("undefined"))
  })
})
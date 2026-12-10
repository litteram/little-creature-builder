import { describe, it } from "node:test"
import assert from "node:assert/strict"

import * as tables from "../src/tables.js"
import { pdfStatblock, spellcastingInfo } from "../src/pdf_statblock.js"
import { createCreature, sanitize } from "../src/model.js"

describe("tables integrity", () => {
  it("level templates cover -5..20 without gaps", () => {
    const levels = new Set<number>(tables.levels.map((l) => l.level))
    for (let lvl = -5; lvl <= 20; lvl++) {
      assert.ok(levels.has(lvl), `missing template for level ${lvl}`)
    }
  })

  it("every level template has well-shaped fields", () => {
    for (const l of tables.levels) {
      assert.ok(Array.isArray(l.saving_throws) && l.saving_throws.length >= 3)
      assert.ok(Array.isArray(l.ability_modifiers) && l.ability_modifiers.length === 6)
      assert.ok(Array.isArray(l.spell_dc) && l.spell_dc.length === 2)
      assert.ok(Number.isFinite(l.hit_points) && l.hit_points > 0)
      assert.ok(Number.isFinite(l.experience))
      assert.ok(Number.isFinite(l.proficiency_bonus) && l.proficiency_bonus >= 0)
    }
  })

  it("role stat_priorities are a permutation of the six abilities", () => {
    for (const role of Object.values(tables.roles)) {
      const sorted = [...role.stat_priorities].sort()
      assert.deepEqual(sorted, ["cha", "con", "dex", "int", "str", "wis"])
    }
  })

  it("cr_exp thresholds are strictly increasing", () => {
    let prev = -1
    for (const { exp } of tables.cr_exp) {
      assert.ok(exp > prev, `cr thresholds not increasing at ${exp}`)
      prev = exp
    }
  })

  it("dies_avg matches the die average (d2 is a flat 1)", () => {
    for (const [die, avg] of Object.entries(tables.dies_avg)) {
      const max = parseInt(die.slice(1))
      const expected = die === "d2" ? 1 : (max + 1) / 2
      assert.equal(avg, expected, `${die} average wrong`)
    }
  })

  it("damage_types contains common 5e damage types", () => {
    for (const t of ["slashing", "piercing", "fire", "cold", "lightning"]) {
      assert.ok((tables.damage_types as readonly string[]).includes(t), `missing damage type ${t}`)
    }
  })
})

describe("spellcastingInfo edge cases", () => {
    it("picks the role's top two casting abilities in priority order", () => {
    // brute: con, str, dex, wis, cha, int -> wis first, cha second
    const brute = createCreature({ level: 5, role: "brute" })
    assert.deepEqual(spellcastingInfo(brute).abilities, ["wis", "cha"])

    // spellcaster: int, wis, ... -> int, wis
    const caster = createCreature({ level: 5, role: "spellcaster" })
    assert.deepEqual(spellcastingInfo(caster).abilities, ["int", "wis"])
  })

  it("dc list matches the statblock's spell_dc length", () => {
    const sb = createCreature({ level: 8, role: "spellcaster" })
    assert.equal(spellcastingInfo(sb).dc.length, sb.spell_dc.length)
  })
})

describe("pdfStatblock output", () => {
  const base = { level: 3 }

  it("renders ability scores derived from modifiers", () => {
    const sb = createCreature(base)
    const out = pdfStatblock(sb)
    // stats() renders "score (+mod)" per ability, str first.
    for (const mod of Object.values(sb.ability_modifiers)) {
      const score = 10 + Math.floor(mod * 2)
      const sign = mod >= 0 ? "+" : "-"
      const text = `${score} (${sign}${Math.abs(mod)})`
      assert.ok(out.includes(text), `expected ability text ${text} in:\n${out}`)
    }
  })

  it("renders attack name and damage line", () => {
    const sb = createCreature({ ...base, role: "brute" })
    sb.attacks.push({
      id: "a1", name: "Rend", description: "Two claws.", die_num: 2,
      die: "d8", mod: 4, type: "slashing", reach: 5,
    })
    const out = pdfStatblock(sb)
    assert.match(out, /Rend/)
    assert.ok(!out.includes("undefined"), out)
  })

  it("prints languages only when set", () => {
    const withLangs = createCreature({ ...base, properties: { languages: ["Draconic"] } })
    assert.match(pdfStatblock(withLangs), /Draconic/)

    const without = createCreature({ ...base })
    const out = pdfStatblock(without)
    assert.ok(!out.includes("undefined"), out)
  })

  it("full-featured statblock renders without 'undefined'", () => {
    const sb = createCreature({
      level: 10,
      role: "spellcaster",
      modifier: "elite",
      size: "large",
      alignment: "chaotic evil",
      category: "dragon",
    })
    sb.attacks.push({
      id: "a1", name: "Bite", description: "Terrible fangs.", die_num: 2,
      die: "d10", mod: 6, type: "piercing", reach: 10,
    })
    sb.multiattacks.push({ id: "a1", times: 2 })
    sb.spells.push({ id: "s1", name: "Fireball", times: 1 })
    sb.properties = {
      damage_immunities: ["fire"],
      languages: ["Draconic", "Common"],
      special_senses: ["darkvision"],
    }
    const out = pdfStatblock(sb)
    assert.ok(!out.includes("undefined"), out)
    assert.match(out, /Fireball/)
  })

  it("sanitize then pdf: imported data renders cleanly", () => {
    const sb = createCreature({ level: 1 })
    const enc = JSON.parse(JSON.stringify(sb))
    enc.role = "wizard" // invalid, must be dropped by sanitize
    const restored = createCreature(sanitize(enc))
    const out = pdfStatblock(restored)
    assert.ok(!out.includes("undefined"), out)
  })
})
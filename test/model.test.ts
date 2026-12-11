import { describe, it } from "node:test"
import assert from "node:assert/strict"

import { createCreature, generateUid, attackDamage, modToAbilityScore, sanitize, entryDC } from "../src/model.js"

describe("generateUid", () => {
  it("is deterministic", () => {
    const a = generateUid({ name: "goblin", level: 1 })
    const b = generateUid({ name: "goblin", level: 1 })
    assert.equal(a, b)
  })

  it("differs for different identity fields", () => {
    const a = generateUid({ name: "goblin", level: 1 })
    const b = generateUid({ name: "goblin", level: 2 })
    const c = generateUid({ name: "ogre", level: 1 })
    assert.notEqual(a, b)
    assert.notEqual(a, c)
  })

  it("does not concatenate-collide (bob/2 vs bo/b2)", () => {
    const a = generateUid({ name: "bob", level: 2 as never })
    const b = generateUid({ name: "bo", level: "b2" as never })
    assert.notEqual(a, b)
  })

  it("returns a non-empty hex string", () => {
    const uid = generateUid({ name: "x" })
    assert.match(uid, /^[0-9a-f]+$/)
    assert.ok(uid.length >= 8)
  })
})

describe("modToAbilityScore", () => {
  it("converts modifiers to 5e ability scores", () => {
    assert.equal(modToAbilityScore(0), 10)
    assert.equal(modToAbilityScore(1), 12)
    assert.equal(modToAbilityScore(-1), 8)
    assert.equal(modToAbilityScore(5), 20)
  })
})

describe("attackDamage", () => {
  const base = {
    id: "a", name: "bite", description: "", mod: 0, reach: 5,
  } as const

  it("computes min/avg/max for 2d6", () => {
    const dmg = attackDamage({ ...base, die_num: 2, die: "d6", type: "slashing" })
    assert.equal(dmg.min, 2)
    assert.equal(dmg.avg, 7)   // 3.5 * 2
    assert.equal(dmg.max, 12)
  })

  it("includes the modifier", () => {
    const dmg = attackDamage({ ...base, die_num: 1, die: "d8", mod: 4, type: "slashing" })
    assert.equal(dmg.min, 5)
    assert.equal(dmg.avg, 8.5) // 4.5 + 4
    assert.equal(dmg.max, 12)
  })
})

describe("createCreature", () => {
  it("creates a level-0 soldier with defaults", () => {
    const sb = createCreature({ name: "Test", level: 0 })
    assert.equal(sb.name, "Test")
    assert.equal(sb.level, 0)
    assert.equal(sb.role, "soldier")
    assert.equal(sb.modifier, "normal")
    assert.equal(sb.size, "medium")
  })

  it("scales hit points by role and modifier", () => {
    const normal = createCreature({ level: 1, role: "soldier", modifier: "normal" })
    const elite = createCreature({ level: 1, role: "soldier", modifier: "elite" })
    const minion = createCreature({ level: 1, role: "soldier", modifier: "minion" })
    // elite hp = 2x normal, minion hp = 0.25x normal (ceil'd)
    assert.ok(elite.hit_points > normal.hit_points)
    assert.ok(minion.hit_points < normal.hit_points)
  })

  it("applies size to hit die", () => {
    const small = createCreature({ level: 1, size: "small" })
    const large = createCreature({ level: 1, size: "large" })
    assert.equal(small.hit_die[1], "d4")
    assert.equal(large.hit_die[1], "d8")
  })

  it("falls back to medium for invalid size", () => {
    const sb = createCreature({ level: 1, size: "tiny" as never })
    assert.equal(sb.size, "medium")
  })

  it("assigns ability modifiers by role priority", () => {
    // brute: priorities [con, str, dex, wis, cha, int]
    const sb = createCreature({ level: 1, role: "brute" })
    // level 1 template ability_modifiers: [3, 2, 1, 1, 0, -1]
    assert.equal(sb.ability_modifiers.con, 3)
    assert.equal(sb.ability_modifiers.str, 2)
    assert.equal(sb.ability_modifiers.dex, 1)
    assert.equal(sb.ability_modifiers.int, -1)
  })

  it("challenge rating grows with level", () => {
    const low = createCreature({ level: 0 })
    const high = createCreature({ level: 5 })
    assert.ok(high.experience > low.experience)
  })

  it("sets uid from identity fields", () => {
    const sb = createCreature({ name: "Zorg", level: 3 })
    assert.equal(sb.uid, generateUid({ name: "Zorg", level: 3 }))
  })
})

describe("sanitize", () => {
  it("passes through valid fields", () => {
    const input = {
      name: "Dragon",
      level: 5,
      role: "brute",
      modifier: "elite",
      size: "large",
      attacks: [{ id: "a1", name: "bite", description: "", die_num: 2, die: "d8", mod: 5, type: "piercing", reach: 10 }],
      multiattacks: [{ id: "a1", times: 2 }],
      spells: [{ id: "s1", name: "fireball", times: 1 }],
      properties: { damage_immunities: ["fire"], languages: ["Draconic"] },
    }
    const out = sanitize(input)
    assert.equal(out.name, "Dragon")
    assert.equal(out.level, 5)
    assert.equal(out.role, "brute")
    assert.equal(out.attacks!.length, 1)
    assert.equal(out.multiattacks!.length, 1)
    assert.equal(out.spells!.length, 1)
    assert.deepEqual(out.properties!.damage_immunities, ["fire"])
  })

  it("drops invalid role/modifier/size", () => {
    const out = sanitize({ role: "wizard", modifier: "godlike", size: "tiny" })
    assert.equal(out.role, undefined)
    assert.equal(out.modifier, undefined)
    assert.equal(out.size, undefined)
  })

  it("drops malformed attacks/spells/multiattacks", () => {
    const out = sanitize({
      attacks: [
        { id: "ok", name: "x", description: "", die_num: 1, die: "d6", mod: 0, type: "slashing", reach: 5 },
        { id: "bad", name: 123 },          // wrong types
        "not an object",
      ],
      spells: [{ id: "s", name: "y", times: "once" }],  // times not number
      multiattacks: [{ id: "m" }],                      // missing times
    })
    assert.equal(out.attacks!.length, 1)
    assert.equal(out.spells!.length, 0)
    assert.equal(out.multiattacks!.length, 0)
  })

  it("throws on non-object input", () => {
    assert.throws(() => sanitize("hello"))
    assert.throws(() => sanitize(42))
    assert.throws(() => sanitize(null))
    assert.throws(() => sanitize([1, 2, 3]))
  })

  it("returns empty object for empty input", () => {
    const out = sanitize({})
    assert.deepEqual(out, {})
  })

  it("ignores unknown fields", () => {
    const out = sanitize({ name: "X", evil_field: "drop me", __proto__: "polluted" })
    assert.equal(out.name, "X")
    assert.equal((out as Record<string, unknown>).evil_field, undefined)
  })
})
describe("entryDC", () => {
  it("derives the save target from the creature's ability score", () => {
    const sb = createCreature({ name: "Mage", level: 0 })
    sb.ability_modifiers.int = 5
    assert.equal(entryDC(sb, "int"), 20)
    sb.ability_modifiers.int = 11
    assert.equal(entryDC(sb, "int"), 32)
    assert.equal(entryDC(sb, "int"), 32)
  })

  it("returns undefined without an ability or score", () => {
    const sb = createCreature({ name: "Test", level: 0 })
    assert.equal(entryDC(sb, undefined), undefined)
  })
})

describe("sanitize: spell damage_type and dc", () => {
  it("keeps valid fields and drops invalid ones", () => {
    const out = sanitize({
      name: "x",
      spells: [
        { id: "s1", name: "a", times: 1, damage_type: "fire", dc: "int" },
        { id: "s2", name: "b", times: 1, damage_type: "nonsense", dc: "int" },
      ],
    })
    // malformed rows are dropped whole, like every other list
    assert.equal(out.spells!.length, 1)
    assert.equal(out.spells![0].damage_type, "fire")
    assert.equal(out.spells![0].dc, "int")
  })
})

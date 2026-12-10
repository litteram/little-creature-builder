import { describe, it } from "node:test"
import assert from "node:assert/strict"

import { createCreature, encode, decode, sanitize } from "../src/model.js"

describe("encode / decode (permalink round trip)", () => {
  const sample = () => createCreature({
    name: "Wisp",
    level: 3,
    role: "spellcaster",
    attacks: [{
      id: "a1", name: "zap", description: "Shocking.", die_num: 2,
      die: "d8", mod: 4, type: "lightning", reach: 5,
    }],
  })

  it("round-trips a full statblock", () => {
    const sb = sample()
    const restored = decode(encode(sb))
    assert.deepEqual(restored, JSON.parse(JSON.stringify(sb)))
  })

  it("produces URI-safe output (no raw JSON punctuation)", () => {
    const enc = encode(sample())
    assert.ok(!enc.includes('"'), "raw double quote in encoded string")
    assert.ok(!enc.includes("{"), "raw brace in encoded string")
  })

  it("sanitized round trip survives the import path", () => {
    // Import flow: raw JSON -> sanitize -> createCreature -> encode.
    const enc = encode(sample())
    const restored = createCreature(sanitize(decode(enc)))
    assert.equal(restored.name, "Wisp")
    assert.equal(restored.attacks.length, 1)
    assert.equal(restored.attacks[0].name, "zap")
  })
})

describe("challenge rating mapping", () => {
  it("maps level templates to expected CR", () => {
    // level 0 -> 25 xp -> "1/8"; level 1 -> 50 xp -> "1/4"; level 20 -> 6250 -> "10"
    assert.equal(createCreature({ level: 0 }).challenge_rating, "1/8")
    assert.equal(createCreature({ level: 1 }).challenge_rating, "1/4")
    assert.equal(createCreature({ level: 20 }).challenge_rating, "10")
  })

  it("unknown levels fall back to the level-0 template", () => {
    // templateByLevel falls back to tables.levels[5], which is level 0.
    const sb = createCreature({ level: 999 })
    assert.equal(sb.level, 0)
    assert.equal(sb.experience, createCreature({ level: 0 }).experience)
    const negative = createCreature({ level: -6 })
    assert.equal(negative.level, 0)
  })

  it("xp never decreases with level", () => {
    let prev = -1
    for (let lvl = -5; lvl <= 20; lvl++) {
      const xp = createCreature({ level: lvl }).experience
      assert.ok(xp >= prev, `level ${lvl} (${xp}) < level ${lvl - 1} (${prev})`)
      prev = xp
    }
  })
})

describe("hit die estimation", () => {
  it("never returns zero dies for tiny hit points", () => {
    const sb = createCreature({ level: -5 })
    const [dies, die] = sb.hit_die
    assert.equal(dies, 1)
    assert.equal(die, "d6") // medium is the fallback size
  })

  it("scales die count with hit points", () => {
    const low = createCreature({ level: 0 })
    const high = createCreature({ level: 20 })
    assert.ok(high.hit_die[0] > low.hit_die[0],
      `lvl20 dies ${high.hit_die[0]} should exceed lvl0 dies ${low.hit_die[0]}`)
  })

  it("average die coverage can reach the creature's hit points", () => {
    const avgByDie: Record<string, number> = { d4: 2.5, d6: 3.5, d8: 4.5, d10: 5.5, d20: 10.5 }
    for (const lvl of [0, 1, 5, 10, 20]) {
      const sb = createCreature({ level: lvl })
      const [dies, die] = sb.hit_die
      const sway = Math.ceil((sb.hit_points / 100) * 15)
      // The die count is chosen so the average roll lands within sway of hp
      // (or just below hp when hp itself is below one die's sway band).
      const covered = avgByDie[die] * dies >= sb.hit_points - sway
      assert.ok(covered,
        `level ${lvl}: ${dies}x${die} does not cover ${sb.hit_points} hp`)
    }
  })
})

describe("createCreature derived stats", () => {
  it("keeps armor_class sane across levels", () => {
    for (let lvl = -5; lvl <= 20; lvl++) {
      const ac = createCreature({ level: lvl }).armor_class
      assert.ok(Number.isFinite(ac) && ac >= 10, `level ${lvl} ac ${ac} out of range`)
    }
  })

  it("spell dc drops by 3 for the secondary caster", () => {
    const sb = createCreature({ level: 5, role: "spellcaster" })
    assert.equal(sb.spell_dc[0] - sb.spell_dc[1], 3)
  })

  it("minion modifier lowers armor class below normal", () => {
    const normal = createCreature({ level: 5, modifier: "normal" })
    const minion = createCreature({ level: 5, modifier: "minion" })
    assert.ok(minion.armor_class < normal.armor_class)
  })

  it("speed is base 25 plus role adjustment", () => {
    assert.equal(createCreature({ level: 0, role: "soldier" }).speed, 25)
    assert.ok(createCreature({ level: 0, role: "skirmisher" }).speed > 25)
  })

  it("bad role/modifier labels pass through createCreature (sanitize is the guard)", () => {
    // createCreature only falls back for undefined; validation of external
    // strings is sanitize()'s job (import/permalink path).
    const sb = createCreature({ role: "wizard" as never, modifier: "godlike" as never })
    assert.equal(sb.role, "wizard")
    assert.equal(sb.modifier, "godlike")
    assert.equal(createCreature({}).role, "soldier")
    assert.equal(createCreature({}).modifier, "normal")
    assert.equal(sanitize({ role: "wizard" }).role, undefined)
  })

  it("preserves attacks/spells/multiattacks/properties from opts", () => {
    const atk = { id: "a1", name: "claw", description: "", die_num: 1, die: "d4" as const, mod: 2, type: "slashing" as const, reach: 5 }
    const sb = createCreature({
      attacks: [atk],
      spells: [{ id: "s1", name: "fire bolt", times: 1 }],
      multiattacks: [{ id: "a1", times: 2 }],
      properties: { languages: ["common"] },
    })
    assert.equal(sb.attacks.length, 1)
    assert.equal(sb.spells.length, 1)
    assert.equal(sb.multiattacks.length, 1)
    assert.deepEqual(sb.properties, { languages: ["common"] })
  })
})
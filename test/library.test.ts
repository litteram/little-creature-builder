import { describe, it, beforeEach } from "node:test"
import assert from "node:assert/strict"
import { setDb, memoryStore, type Store } from "../src/db.js"

const { library, libraryKey } = await import("../src/library.js")
const model = await import("../src/model.js")

describe("library", () => {
  let store: Store
  beforeEach(async () => {
    store = memoryStore()
    setDb(store)
    // fresh projections per test: reload empty namespaces
    await library.load("spell")
    await library.load("attack")
  })

  it("save then load round-trips an entry", async () => {
    await library.save("spell", { name: "Fireball", data: { description: "8d6 fire" } })
    await library.load("spell")
    const spells = library.get("spell")
    assert.equal(spells.length, 1)
    assert.equal(spells[0].name, "Fireball")
    assert.deepEqual(spells[0].data, { description: "8d6 fire" })
  })

  it("saves under library:<kind>:<id> keys", async () => {
    const entry = await library.save("attack", { name: "Claw", data: { die: "d8" } })
    const rows = await store.all()
    assert.ok(rows.some((r) => r.key === `library:attack:${entry.id}`))
  })

  it("namespaces are independent: spell saves do not appear under attack", async () => {
    await library.save("spell", { name: "Sleep", data: {} })
    assert.equal(library.get("spell").length, 1)
    assert.equal(library.get("attack").length, 0)
  })

  it("entries come back name-sorted", async () => {
    await library.save("spell", { name: "Zap", data: {} })
    await library.save("spell", { name: "Arrow", data: {} })
    assert.deepEqual(library.get("spell").map((e) => e.name), ["Arrow", "Zap"])
  })

  it("remove deletes the entry", async () => {
    const entry = await library.save("spell", { name: "Temp", data: {} })
    await library.remove("spell", entry.id)
    await library.load("spell")
    assert.equal(library.get("spell").length, 0)
    assert.equal(await store.get(libraryKey(store, "spell", entry.id)), undefined)
  })

  it("load skips malformed entries", async () => {
    await store.put("library:spell:bad", { nope: true })
    await library.load("spell")
    assert.equal(library.get("spell").length, 0)
  })
})

describe("library bridges", () => {
  let store: Store
  beforeEach(async () => {
    store = memoryStore()
    setDb(store)
    await library.load("spell")
    await library.load("attack")
    model.state.init({ name: "Bridge Test", level: 0 })
  })

  it("saveSpell stores name and description under spell", async () => {
    model.spell.new({ name: "Burning Hands", description: "3d6 fire, DC 13" })
    const sp = model.state.current.spells[0]
    await model.libraryBridge.saveSpell(sp)
    await library.load("spell")
    const entry = library.get("spell")[0]
    assert.equal(entry.name, "Burning Hands")
    assert.equal((entry.data as any).description, "3d6 fire, DC 13")
  })

  it("saving the same spell name twice updates in place", async () => {
    model.spell.new({ name: "Shield", description: "+5 AC" })
    await model.libraryBridge.saveSpell(model.state.current.spells[0])
    model.spell.new({ name: "Shield", description: "+5 AC, reflect" })
    const second = model.state.current.spells.find((s) => s.description === "+5 AC, reflect")!
    await model.libraryBridge.saveSpell(second)
    await library.load("spell")
    assert.equal(library.get("spell").length, 1)
    assert.equal((library.get("spell")[0].data as any).description, "+5 AC, reflect")
  })

  it("saveAttack stores the full attack shape", async () => {
    model.attack.new({ name: "Bite", die_num: 1, die: "d8", mod: 3, type: "piercing", reach: 5, description: "fearsome" })
    await model.libraryBridge.saveAttack(model.state.current.attacks[0])
    await library.load("attack")
    const entry = library.get("attack")[0]
    assert.equal(entry.name, "Bite")
    assert.equal((entry.data as any).die, "d8")
    assert.equal((entry.data as any).description, "fearsome")
  })

  it("spells picked up from the library carry their description", async () => {
    await library.save("spell", { name: "Magic Missile", data: { description: "3 darts, 1d4+1 each" } })
    model.spell.addFromLibrary("spell")
    const sp = model.state.current.spells.find((s) => s.name === "Magic Missile")
    assert.ok(sp)
    assert.equal(sp.description, "3 darts, 1d4+1 each")
  })

  it("addFromLibrary skips names already on the sheet", async () => {
    await library.save("spell", { name: "Cure Wounds", data: { description: "1d8 + mod" } })
    model.spell.new({ name: "Cure Wounds" })
    model.spell.addFromLibrary("spell")
    assert.equal(model.state.current.spells.filter((s) => s.name === "Cure Wounds").length, 1)
  })

  it("sanitize keeps spell descriptions and rejects non-string ones", async () => {
    const clean = model.sanitize({
      spells: [{ id: "a", name: "Ok", times: 1, description: "fine" },
               { id: "b", name: "Bad", times: 1, description: 42 }],
    })
    assert.deepEqual(clean.spells, [{ id: "a", name: "Ok", times: 1, description: "fine" }])
    // legacy spells without description still pass
    const legacy = model.sanitize({ spells: [{ id: "c", name: "Old", times: 0 }] })
    assert.deepEqual(legacy.spells, [{ id: "c", name: "Old", times: 0 }])
  })
})
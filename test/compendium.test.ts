import { describe, it, beforeEach } from "node:test"
import assert from "node:assert/strict"
import { setDb, memoryStore, type Store } from "../src/db.js"

// The model imports db() from db.js and calls it lazily on every operation,
// so swapping the default store between tests re-points the model too.
import type { StatBlock } from "../src/model.js"

const model = await import("../src/model.js")

function creature(name: string): StatBlock {
  return model.createCreature({ name, level: 3, role: "skirmisher" })
}

describe("compendium persistence", () => {
  let store: Store
  beforeEach(async () => {
    store = memoryStore()
    setDb(store)
    await model.compendium.load() // empty scan -> empty projection
  })

  it("save writes through to the database and updates the projection", async () => {
    const sb = creature("Goblin Boss")
    await model.compendium.save(sb)
    assert.equal(model.state.list[sb.uid]?.name, "Goblin Boss")

    // A fresh load reads the same entry back from the database.
    await model.compendium.load()
    assert.equal(model.state.list[sb.uid]?.name, "Goblin Boss")
  })

  it("save stores under namespaced keys", async () => {
    const sb = creature("Kobold")
    await model.compendium.save(sb)
    const rows = await store.all()
    assert.ok(rows.some((r) => r.key === `compendium:${sb.uid}`),
      "expected a compendium:<uid> entry")
  })

  it("remove deletes from the database and the projection", async () => {
    const sb = creature("Bandit")
    await model.compendium.save(sb)
    await model.compendium.remove(sb.uid)
    assert.equal(model.state.list[sb.uid], undefined)

    await model.compendium.load()
    assert.equal(model.state.list[sb.uid], undefined)
  })

  it("load ignores foreign namespaces", async () => {
    await store.put("current:editor", { name: "draft" })
    await store.put("meta:migrated-v1", true)
    await model.compendium.load()
    assert.equal(Object.keys(model.state.list).length, 0)
  })

  it("saving the same uid twice replaces, not duplicates", async () => {
    const sb = creature("Bandit")
    await model.compendium.save(sb)
    await model.compendium.save({ ...sb, name: "Bandit King" })
    await model.compendium.load()
    assert.equal(Object.keys(model.state.list).length, 1)
    assert.equal(model.state.list[sb.uid].name, "Bandit King")
  })

  it("loadCurrent restores the editor draft", async () => {
    const sb = creature("Draftling")
    await store.put("current:editor", sb)
    const restored = await model.compendium.loadCurrent()
    assert.equal(restored?.name, "Draftling")
  })

  it("loadCurrent yields undefined when no draft exists", async () => {
    assert.equal(await model.compendium.loadCurrent(), undefined)
  })
})
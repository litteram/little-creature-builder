import { describe, it, beforeEach } from "node:test"
import assert from "node:assert/strict"
import { createStore, memoryStore, splitKey, namespaceOf } from "../src/db.js"
import type { Store } from "../src/db.js"

describe("db key conventions", () => {
  it("key() joins model and key with a colon", () => {
    const s = memoryStore()
    assert.equal(s.key("compendium", "abc"), "compendium:abc")
  })

  it("splitKey / namespaceOf round-trip", () => {
    assert.deepEqual(splitKey("compendium:abc"), ["compendium", "abc"])
    assert.deepEqual(splitKey("current:editor"), ["current", "editor"])
    assert.deepEqual(splitKey("meta:migrated-v1"), ["meta", "migrated-v1"])
    assert.equal(namespaceOf("compendium:abc"), "compendium")
  })

  it("keys without a separator keep the whole key as namespace", () => {
    assert.deepEqual(splitKey("orphan"), ["orphan", ""])
    assert.equal(namespaceOf("orphan"), "orphan")
  })
})

describe("memory store", () => {
  let s: Store
  beforeEach(() => { s = memoryStore() })

  it("get/put/delete round-trip structured values", async () => {
    await s.put("compendium:u1", { uid: "u1", name: "Goblin", hp: 7 })
    assert.deepEqual(await s.get("compendium:u1"), { uid: "u1", name: "Goblin", hp: 7 })
    assert.equal(await s.get("compendium:missing"), undefined)
    await s.delete("compendium:u1")
    assert.equal(await s.get("compendium:u1"), undefined)
  })

  it("scan returns only entries of one namespace", async () => {
    await s.put("compendium:a", 1)
    await s.put("compendium:b", 2)
    await s.put("current:editor", 3)
    await s.put("meta:flag", true)
    const rows = await s.scan("compendium:")
    assert.deepEqual(rows.map((r) => r.key).sort(), ["compendium:a", "compendium:b"])
    assert.deepEqual(rows.map((r) => r.value).sort(), [1, 2])
  })

  it("scan of an empty namespace returns nothing", async () => {
    await s.put("current:editor", 1)
    assert.deepEqual(await s.scan("compendium:"), [])
  })

  it("all returns every entry", async () => {
    await s.put("a:1", 1)
    await s.put("b:2", 2)
    const rows = await s.all()
    assert.equal(rows.length, 2)
  })

  it("clear removes everything", async () => {
    await s.put("a:1", 1)
    await s.clear()
    assert.deepEqual(await s.all(), [])
  })
})

describe("createStore", () => {
  it("falls back to memory without an IDBFactory", async () => {
    const s = createStore(undefined)
    await s.put("x:y", 1)
    assert.equal(await s.get("x:y"), 1)
  })
})

// ---------------------------------------------------------------------------
// Minimal IndexedDB fake: enough of the IDB request/event API for idbBackend.
// ---------------------------------------------------------------------------

class FakeRequest<T> {
  result: T | undefined = undefined
  error: unknown = undefined
  onsuccess: (() => void) | null = null
  onerror: (() => void) | null = null

  succeed(result: T) {
    this.result = result
    // async delivery, like real IDB
    setTimeout(() => this.onsuccess?.(), 0)
  }
  fail(err: unknown) {
    this.error = err
    setTimeout(() => this.onerror?.(), 0)
  }
}

class FakeObjectStore {
  constructor(private map: Map<string, unknown>) {}

  get(key: string): FakeRequest<unknown> {
    const req = new FakeRequest<unknown>()
    setTimeout(() => req.succeed(this.map.get(key)), 0)
    return req
  }

  put(value: unknown, key: string): FakeRequest<unknown> {
    const req = new FakeRequest<unknown>()
    setTimeout(() => { this.map.set(key, value); req.succeed(undefined) }, 0)
    return req
  }

  delete(key: string): FakeRequest<unknown> {
    const req = new FakeRequest<unknown>()
    setTimeout(() => { this.map.delete(key); req.succeed(undefined) }, 0)
    return req
  }

  clear(): FakeRequest<undefined> {
    const req = new FakeRequest<undefined>()
    setTimeout(() => { this.map.clear(); req.succeed(undefined) }, 0)
    return req
  }

  openCursor(range?: FakeKeyRange): FakeRequest<FakeCursor | null> {
    const req = new FakeRequest<FakeCursor | null>()
    const keys = [...this.map.keys()]
      .filter((k) => !range || range.contains(k))
      .sort()
    const entries = keys.map((k) => ({ key: k, value: this.map.get(k) }))
    let i = 0
    const cursor: FakeCursor = {
      get key() { return entries[i]?.key },
      get value() { return entries[i]?.value },
      continue() { i++; drive() },
    }
    const drive = () => {
      if (i < entries.length) {
        req.succeed(cursor)
      } else {
        // null cursor signals exhaustion on the next success delivery
        req.succeed(null)
      }
    }
    setTimeout(drive, 0)
    return req
  }
}

interface FakeCursor {
  key: string | undefined
  value: unknown
  continue(): void
}

class FakeKeyRange {
  constructor(
    private lower: string,
    private upper: string,
    private lowerOpen: boolean,
    private upperOpen: boolean,
  ) {}
  static bound(lower: string, upper: string, lo = false, hi = false) {
    return new FakeKeyRange(lower, upper, lo, hi)
  }
  contains(key: string): boolean {
    if (this.lowerOpen ? key <= this.lower : key < this.lower) return false
    if (this.upperOpen ? key >= this.upper : key > this.upper) return false
    return true
  }
}

class FakeTransaction {
  oncomplete: (() => void) | null = null
  onerror: (() => void) | null = null
  onabort: (() => void) | null = null
  constructor(private store: FakeObjectStore) {}
  objectStore() { return this.store }
  done() { setTimeout(() => this.oncomplete?.(), 0) }
}

class FakeDb {
  objectStoreNames = { contains: () => true }
  constructor(private store: FakeObjectStore) {}
  createObjectStore() { return this.store }
  transaction(): FakeTransaction {
    const t = new FakeTransaction(this.store)
    setTimeout(() => t.oncomplete?.(), 0)
    return t
  }
  close() {}
}

class FakeIdbFactory {
  databases = new Map<string, Map<string, unknown>>()
  open(name: string): FakeRequest<FakeDb> {
    const req = new FakeRequest<FakeDb>()
    if (!this.databases.has(name)) this.databases.set(name, new Map())
    const store = new FakeObjectStore(this.databases.get(name)!)
    setTimeout(() => {
      req.result = new FakeDb(store)
      req.onsuccess?.()
    }, 0)
    return req
  }
  deleteDatabase() {}
}

describe("indexeddb-backed store (fake idb)", () => {
  let s: Store
  beforeEach(async () => {
    const idb = new FakeIdbFactory() as unknown as IDBFactory
    s = createStore(idb)
    // The fake's transaction() reports completion on open-timeout; the
    // backend awaits tx completion per operation, which works with the
    // setTimeout-driven fake.
    await s.ready()
  })

  it("put/get round-trip", async () => {
    await s.put("compendium:u1", { uid: "u1", name: "Goblin" })
    assert.deepEqual(await s.get("compendium:u1"), { uid: "u1", name: "Goblin" })
  })

  it("delete removes the entry", async () => {
    await s.put("compendium:u1", 1)
    await s.delete("compendium:u1")
    assert.equal(await s.get("compendium:u1"), undefined)
  })

  it("scan is namespace-scoped", async () => {
    await s.put("compendium:a", 1)
    await s.put("compendium:b", 2)
    await s.put("current:editor", 3)
    const rows = await s.scan("compendium:")
    assert.deepEqual(rows.map((r) => r.key).sort(), ["compendium:a", "compendium:b"])
  })
})
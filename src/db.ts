/**
 * Tiny persistence layer over IndexedDB with Redis-inspired conventions.
 *
 * Keys are namespaced strings: `model_name:key` (e.g. `compendium:abc123`,
 * `settings:ui`). Everything lives in a single object store keyed by the
 * full key, and subset scans walk the key space filtering by namespace
 * prefix (`compendium:`), so scanning one model never touches another.
 *
 * When IndexedDB is unavailable (tests, private mode) an in-memory Map
 * backend takes over transparently; the API is identical.
 */

const DB_NAME = "little-creature-builder"
const DB_VERSION = 1
const STORE = "kv"

/** Separator between model name and key, Redis-style. */
const SEP = ":"

export type KeyValue = { key: string; value: unknown }

export interface Store {
  ready(): Promise<void>
  /** Get a decoded value by full key. Resolves undefined when absent. */
  get(key: string): Promise<unknown>
  /** Set a decoded value. */
  put(key: string, value: unknown): Promise<void>
  delete(key: string): Promise<void>
  /** All entries whose key starts with `namespace` (pass "compendium:"). */
  scan(namespace: string): Promise<KeyValue[]>
  /** Every entry in the store. */
  all(): Promise<KeyValue[]>
  clear(): Promise<void>
  /** Namespaced key helper: key("compendium", uid). */
  key(model: string, key: string): string
}

/** In-memory store: same API as IndexedDB, used when no factory is given. */
export function memoryStore(): Store {
  const map = new Map<string, unknown>()
  return {
    async ready() { /* nothing to open */ },
    async get(key) { return map.get(key) },
    async put(key, value) { map.set(key, value) },
    async delete(key) { map.delete(key) },
    async scan(namespace) {
      const out: KeyValue[] = []
      for (const [key, value] of map) {
        if (key.startsWith(namespace)) out.push({ key, value })
      }
      return out
    },
    async all() {
      return [...map].map(([key, value]) => ({ key, value }))
    },
    async clear() { map.clear() },
    key: buildKey,
  }
}

function buildKey(model: string, key: string): string {
  return model + SEP + key
}

/** Split a full key into its namespace and rest: "compendium:uid" -> ["compendium", "uid"]. */
export function splitKey(fullKey: string): [string, string] {
  const idx = fullKey.indexOf(SEP)
  return idx < 0 ? [fullKey, ""] : [fullKey.slice(0, idx), fullKey.slice(idx + SEP.length)]
}

/** Namespace of a full key ("compendium:uid" -> "compendium"). */
export function namespaceOf(fullKey: string): string {
  return splitKey(fullKey)[0]
}

function idbBackend(idbFactory: IDBFactory): Store {
  let dbPromise: Promise<IDBDatabase> | undefined

  function open(): Promise<IDBDatabase> {
    if (!dbPromise) {
      dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
        let req: IDBOpenDBRequest
        try {
          req = idbFactory.open(DB_NAME, DB_VERSION)
        } catch (e) {
          reject(e as Error)
          return
        }
        req.onupgradeneeded = () => {
          const db = req.result
          if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE)
        }
        req.onsuccess = () => resolve(req.result)
        req.onerror = () => reject(req.error)
        req.onblocked = () => reject(new Error("IndexedDB open blocked"))
      })
    }
    // a failed open must not poison the memoized promise forever
    dbPromise.catch(() => { dbPromise = undefined })
    return dbPromise
  }

  function request<T>(req: IDBRequest<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    })
  }

  /**
   * Run one request in a transaction and await its success. Transactions
   * auto-commit; for a single request per transaction, request success is
   * the meaningful completion point (waiting for the `complete` event only
   * adds event-ordering races).
   */
  async function tx(mode: IDBTransactionMode, fn: (store: IDBObjectStore) => IDBRequest): Promise<void> {
    const db = await open()
    const t = db.transaction(STORE, mode)
    await request(fn(t.objectStore(STORE)) as unknown as IDBRequest<void>)
  }

  return {
    async ready() { await open() },
    async get(key) {
      const db = await open()
      const t = db.transaction(STORE, "readonly")
      return request(t.objectStore(STORE).get(key))
    },
    async put(key, value) {
      await tx("readwrite", (store) => store.put(value, key))
    },
    async delete(key) {
      await tx("readwrite", (store) => store.delete(key))
    },
    async scan(namespace) {
      const db = await open()
      const t = db.transaction(STORE, "readonly")
      const store = t.objectStore(STORE)
      // Scan without IDBKeyRange: open a cursor over all keys and filter.
      // The key sets here are tiny (one entry per creature), so this is
      // cheaper than the range plumbing and keeps the store testable.
      const cursorReq = store.openCursor()
      const out: KeyValue[] = await new Promise((resolve, reject) => {
        const acc: KeyValue[] = []
        cursorReq.onsuccess = () => {
          const c = cursorReq.result as IDBCursorWithValue | null
          if (c) {
            const key = String(c.key)
            if (key.startsWith(namespace)) acc.push({ key, value: c.value })
            c.continue()
          } else resolve(acc)
        }
        cursorReq.onerror = () => reject(cursorReq.error)
      })
      return out
    },
    async all() {
      const db = await open()
      const t = db.transaction(STORE, "readonly")
      const cursorReq = t.objectStore(STORE).openCursor()
      const out: KeyValue[] = await new Promise((resolve, reject) => {
        const acc: KeyValue[] = []
        const cursor = cursorReq
        cursor.onsuccess = () => {
          const c = cursorReq.result as IDBCursorWithValue | null
          if (c) {
            acc.push({ key: String(c.key), value: c.value })
            c.continue()
          } else resolve(acc)
        }
        cursor.onerror = () => reject(cursorReq.error)
      })
      return out
    },
    async clear() {
      await tx("readwrite", (store) => store.clear())
    },
    key: buildKey,
  }
}

/**
 * Create a store. Pass an IDBFactory to use IndexedDB (browser); omit it (or
 * pass an unavailable factory) to get the in-memory fallback.
 */
export function createStore(idb?: IDBFactory | undefined): Store {
  if (idb) return idbBackend(idb)
  return memoryStore()
}

/** The browser's default store; memoized because opening twice is wasteful. */
let defaultStore: Store | undefined
export function db(): Store {
  if (!defaultStore) {
    const idb = typeof indexedDB !== "undefined" ? indexedDB : undefined
    if (idb) {
      try {
        defaultStore = idbBackend(idb)
      } catch {
        defaultStore = memoryStore()
      }
    } else {
      defaultStore = memoryStore()
    }
  }
  return defaultStore
}

/** Test seam: swap the default store (e.g. memory backend). */
export function setDb(store: Store | undefined): void {
  defaultStore = store
}
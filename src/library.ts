/**
 * Library: reusable named entries (spells, actions, ...) shared across
 * creatures. Same conventions as the compendium, one namespace per kind:
 * `library:<kind>:<id>`.
 *
 * Entries are generic: the model-specific payload lives under `data`, so the
 * persistence layer never needs to know what a spell or an action contains.
 */

import { signal } from "@preact/signals"
import { db } from "./db.js"

export type LibraryEntry<T = unknown> = {
  id: string
  name: string
  data: T
}

export type LibraryKind = string

const isStr = (x: unknown): x is string => typeof x === "string"
const isObj = (x: unknown): x is Record<string, unknown> =>
  typeof x === "object" && x !== null && !Array.isArray(x)

function isEntry(x: unknown): x is LibraryEntry {
  return isObj(x) && isStr(x.id) && isStr(x.name) && "data" in x
}

export const libraryKey = (store: { key(m: string, k: string): string }, kind: LibraryKind, id: string) =>
  store.key(`library:${kind}`, id)

export function randomId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID().slice(0, 8)
  }
  return Math.random().toString(36).slice(2, 10)
}

let version = signal(0)

/** Read-only signal: bump it (internally) to refresh renders. */
export const libraryVersion = () => version.value

const project: { [kind: string]: LibraryEntry[] } = {}

function projectOf(kind: LibraryKind): LibraryEntry[] {
  return project[kind] ?? []
}

export const library = {
  /** The projection for one kind (name-sorted). Render code reads version too. */
  get(kind: LibraryKind): LibraryEntry[] {
    version.value
    return [...projectOf(kind)].sort((a, b) => a.name.localeCompare(b.name))
  },

  /** Read `library:<kind>:*` into the projection. Call once at startup. */
  async load(kind: LibraryKind): Promise<void> {
    const store = db()
    const prefix = store.key(`library:${kind}`, "")
    const rows = await store.scan(prefix)
    const entries: LibraryEntry[] = []
    for (const { key, value } of rows) {
      if (isEntry(value)) {
        entries.push({ id: key.slice(prefix.length), name: value.name, data: value.data })
      }
    }
    entries.sort((a, b) => a.name.localeCompare(b.name))
    project[kind] = entries
    version.value++
  },

  async save(kind: LibraryKind, entry: Omit<LibraryEntry, "id"> & { id?: string }): Promise<LibraryEntry> {
    const store = db()
    const id = entry.id ?? randomId()
    const full: LibraryEntry = { id, name: entry.name, data: entry.data }
    await store.put(libraryKey(store, kind, id), full)
    const list = projectOf(kind).filter((e) => e.id !== id)
    list.push(full)
    project[kind] = list
    version.value++
    return full
  },

  async remove(kind: LibraryKind, id: string): Promise<void> {
    await db().delete(libraryKey(db(), kind, id))
    project[kind] = projectOf(kind).filter((e) => e.id !== id)
    version.value++
  },
}
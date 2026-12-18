import { vi } from "vitest"
import type { NoteDTO } from "@/entities/note/model/types"
import type { User } from "@/entities/user"

export interface FakeDb {
  users: User[]
  notes: NoteDTO[]
}

export const alice: User = {
  id: "u1",
  email: "alice@mail.com",
  password: "password1",
}

export const bob: User = {
  id: "u2",
  email: "bob@mail.com",
  password: "password2",
}

export function makeNote(overrides: Partial<NoteDTO> = {}): NoteDTO {
  return {
    id: "n1",
    authorId: alice.id,
    title: "Note",
    content: "",
    createdAt: "2026-01-01T00:00:00.000Z",
    hidden: false,
    tags: [],
    ...overrides,
  }
}

export function seedNotes(): NoteDTO[] {
  return [
    makeNote({
      id: "n1",
      title: "Groceries",
      content: "milk and eggs",
      createdAt: "2026-01-01T10:00:00.000Z",
      tags: ["home"],
    }),
    makeNote({
      id: "n2",
      title: "Work plan",
      content: "ship the release",
      createdAt: "2026-01-02T10:00:00.000Z",
      tags: ["work", "urgent"],
    }),
    makeNote({
      id: "n3",
      title: "Secret diary",
      content: "dear diary",
      createdAt: "2026-01-03T10:00:00.000Z",
      hidden: true,
    }),
    makeNote({
      id: "n4",
      title: "Books",
      content: "read more",
      createdAt: "2026-01-04T10:00:00.000Z",
    }),
    makeNote({
      id: "n5",
      authorId: bob.id,
      title: "Bob only",
      createdAt: "2026-01-05T10:00:00.000Z",
    }),
  ]
}

const json = (body: unknown, status = 200) =>
  ({
    ok: status < 400,
    status,
    json: async () => body,
  }) as Response

/** In-memory stand-in for json-server, installed as the global fetch. */
export function installFakeApi(initial?: Partial<FakeDb>) {
  const db: FakeDb = {
    users: initial?.users ?? [alice, bob],
    notes: initial?.notes ?? seedNotes(),
  }
  let counter = 0
  let failing: string | null = null

  const fetchMock = vi.fn(
    async (input: RequestInfo | URL, init: RequestInit = {}) => {
      const url = new URL(String(input))
      const method = init.method ?? "GET"
      const [, resource, id] = url.pathname.split("/")
      const body = init.body ? JSON.parse(String(init.body)) : undefined

      if (failing && `${method} ${url.pathname}`.startsWith(failing)) {
        return json({}, 500)
      }

      if (resource === "users") {
        if (method === "POST") {
          const user = { id: `user-${++counter}`, ...body }
          db.users.push(user)
          return json(user, 201)
        }
        const email = url.searchParams.get("email")
        return json(db.users.filter((u) => !email || u.email === email))
      }

      if (resource === "notes") {
        if (id) {
          const index = db.notes.findIndex((n) => n.id === id)
          if (index === -1) return json({}, 404)
          if (method === "PATCH") {
            db.notes[index] = { ...db.notes[index], ...body }
          }
          if (method === "DELETE") {
            return json(db.notes.splice(index, 1)[0])
          }
          return json(db.notes[index])
        }

        if (method === "POST") {
          const note = { id: `note-${++counter}`, ...body }
          db.notes.push(note)
          return json(note, 201)
        }
        return json(listNotes(db.notes, url.searchParams))
      }

      return json({}, 404)
    },
  )

  vi.stubGlobal("fetch", fetchMock)

  return {
    db,
    fetchMock,
    /** Make every request whose "METHOD /path" starts with `prefix` fail. */
    failOn: (prefix: string) => {
      failing = prefix
    },
  }
}

function listNotes(notes: NoteDTO[], params: URLSearchParams) {
  let result = [...notes]

  const authorId = params.get("authorId")
  if (authorId) result = result.filter((n) => n.authorId === authorId)
  if (params.get("hidden") === "false") result = result.filter((n) => !n.hidden)

  const where = params.get("_where")
  if (where) {
    const { or } = JSON.parse(where) as {
      or: Record<string, { contains: string }>[]
    }
    result = result.filter((n) =>
      or.some((cond) =>
        Object.entries(cond).some(([field, { contains }]) =>
          String(n[field as keyof NoteDTO])
            .toLowerCase()
            .includes(contains.toLowerCase()),
        ),
      ),
    )
  }

  const sort = params.get("_sort")
  if (sort) {
    const desc = sort.startsWith("-")
    const field = sort.replace("-", "") as "createdAt"
    result.sort((a, b) => a[field].localeCompare(b[field]) * (desc ? -1 : 1))
  }

  const page = Number(params.get("_page") ?? 1)
  const perPage = Number(params.get("_per_page") ?? 10)
  const pages = Math.max(1, Math.ceil(result.length / perPage))
  return {
    data: result.slice((page - 1) * perPage, page * perPage),
    first: 1,
    last: pages,
    prev: page > 1 ? page - 1 : null,
    next: page < pages ? page + 1 : null,
    items: result.length,
    pages,
  }
}

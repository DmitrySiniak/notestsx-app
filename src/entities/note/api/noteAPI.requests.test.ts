import { afterEach, describe, expect, test, vi } from "vitest"
import {
  createNote,
  deleteNote,
  fetchNote,
  fetchTags,
  updateNote,
} from "./noteAPI"

const stubFetch = (body: unknown, status = 200) => {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: status < 400,
    status,
    json: async () => body,
  })
  vi.stubGlobal("fetch", fetchMock)
  return fetchMock
}

const signal = new AbortController().signal
const note = {
  authorId: "1",
  title: "A",
  content: "",
  createdAt: new Date(),
  hidden: false,
  tags: [],
}

afterEach(() => vi.unstubAllGlobals())

describe("fetchNote", () => {
  test("maps note from server", async () => {
    stubFetch({ ...note, id: "1", createdAt: "2026-01-01T00:00:00.000Z" })

    const result = await fetchNote({ signal, id: "1" })

    expect(result?.createdAt).toBeInstanceOf(Date)
  })

  test("returns null on 404", async () => {
    stubFetch({}, 404)

    await expect(fetchNote({ signal, id: "1" })).resolves.toBeNull()
  })

  test("throws on other errors", async () => {
    stubFetch({}, 500)

    await expect(fetchNote({ signal, id: "1" })).rejects.toThrow()
  })
})

test("fetchTags returns unique tags", async () => {
  stubFetch([{ tags: ["a", "b"] }, { tags: ["b"] }])

  await expect(fetchTags({ signal, authorId: "1" })).resolves.toEqual([
    "a",
    "b",
  ])
})

test.each([
  ["POST", "/notes", () => createNote(note)],
  ["PATCH", "/notes/1", () => updateNote({ id: "1", note })],
  ["DELETE", "/notes/1", () => deleteNote("1")],
])("sends %s %s", async (method, path, request) => {
  const fetchMock = stubFetch({})

  await request()

  expect(fetchMock).toHaveBeenCalledWith(
    `http://localhost:3000${path}`,
    expect.objectContaining({ method }),
  )
})

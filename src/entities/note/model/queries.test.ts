import { beforeEach, describe, expect, test } from "vitest"
import { QueryClient } from "@tanstack/react-query"
import {
  changeNotes,
  findTitle,
  refreshNotes,
  restorePreviousNotes,
  savePreviousNotes,
  type NotesCache,
} from "./queries"
import type { Note } from "./types"

const note: Note = {
  id: "1",
  authorId: "1",
  title: "First",
  content: "",
  createdAt: new Date(),
  hidden: false,
  tags: [],
}
const key = ["notes", "1", ""]

describe("notes cache helpers", () => {
  let client: QueryClient

  const titles = () =>
    client
      .getQueryData<NotesCache>(key)!
      .pages.flatMap((page) => page.data)
      .map((n) => n.title)

  beforeEach(() => {
    client = new QueryClient()
    client.setQueryData(key, { pages: [{ data: [note] }], pageParams: [1] })
  })

  test("changeNotes applies function to every page", () => {
    changeNotes(client, (notes) => notes.map((n) => ({ ...n, title: "New" })))

    expect(titles()).toEqual(["New"])
  })

  test("restorePreviousNotes rolls changes back", () => {
    const previous = savePreviousNotes(client)
    changeNotes(client, () => [])

    restorePreviousNotes(client, previous)

    expect(titles()).toEqual(["First"])
  })

  test("findTitle looks in lists", () => {
    expect(findTitle(client, "1")).toBe("First")
  })

  test("findTitle looks in a single note cache", () => {
    client.setQueryData(["note", "2"], { ...note, id: "2", title: "Second" })

    expect(findTitle(client, "2")).toBe("Second")
  })

  test("findTitle returns empty string for unknown id", () => {
    expect(findTitle(client, "404")).toBe("")
  })

  test("refreshNotes invalidates notes and tags", () => {
    client.setQueryData(["tags", "1"], [])

    refreshNotes(client)

    expect(client.getQueryState(key)?.isInvalidated).toBe(true)
    expect(client.getQueryState(["tags", "1"])?.isInvalidated).toBe(true)
  })
})

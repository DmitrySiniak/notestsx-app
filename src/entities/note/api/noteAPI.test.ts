import { afterEach, describe, expect, test, vitest } from "vitest"
import { fetchNotes } from "./noteAPI"
import { mapNoteFromDTO } from "../lib/mapNoteFromDTO"
import type { NoteDTO } from "../model/types"
import type { User } from "@/entities/user"

describe("fetchNotes", () => {
  afterEach(() => {
    vitest.unstubAllGlobals()
  })

  test("returns valid notes", async () => {
    const noteDTO = getMockNoteDTO()
    const user = getMockUser()

    vitest.stubGlobal("fetch", async (url: string) => {
      expect(new URL(url).pathname).toBe("/notes")
      return {
        json: async () => ({
          first: 1,
          last: 1,
          next: null,
          prev: null,
          items: 1,
          pages: 1,
          data: [noteDTO],
        }),
      }
    })

    const page = await fetchNotes({
      signal: new AbortController().signal,
      filters: new URLSearchParams(),
      page: 1,
      user,
    })

    expect(page.first).toBe(1)
    expect(page.last).toBe(1)
    expect(page.next).toBeNull()
    expect(page.prev).toBeNull()
    expect(page.items).toBe(1)
    expect(page.pages).toBe(1)
    expect(page.data).toEqual([mapNoteFromDTO(noteDTO)])
  })
})

function getMockUser(): User {
  return {
    id: "1",
    email: "test@test.com",
    password: "test",
  }
}

function getMockNoteDTO(): NoteDTO {
  return {
    id: "1",
    title: "Test Note",
    content: "Test Content",
    createdAt: new Date().toISOString(),
    authorId: "1",
    hidden: false,
    tags: [],
  }
}

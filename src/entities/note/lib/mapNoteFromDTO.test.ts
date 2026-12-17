import { expect, test } from "vitest"
import { mapNoteFromDTO } from "./mapNoteFromDTO"
import type { NoteDTO } from "../model/types"

test("maps dto to note", () => {
  const now = new Date()
  const noteDTO: NoteDTO = {
    id: "1",
    authorId: "1",
    title: "Test Title",
    content: "Test Content",
    createdAt: now.toISOString(),
    hidden: false,
    tags: ["1", "2"],
  }

  const note = mapNoteFromDTO(noteDTO)

  expect(note.id).toBe(noteDTO.id)
  expect(note.authorId).toBe(noteDTO.authorId)
  expect(note.title).toBe(noteDTO.title)
  expect(note.content).toBe(noteDTO.content)
  expect(note.createdAt.getTime()).toBe(now.getTime())
  expect(note.hidden).toBe(noteDTO.hidden)
  expect(note.tags).toEqual(noteDTO.tags)
})

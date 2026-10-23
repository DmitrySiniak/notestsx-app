import { useEffect, useState } from "react"
import type { Note, NoteDTO } from "../types"
import { mapNoteFromDTO } from "../utils"

export function useNote(id: string) {
  const [note, setNote] = useState<Note | null>(null)

  useEffect(() => {
    fetch(`http://localhost:3000/notes/${id}`)
      .then((res) => res.json())
      .then((data: NoteDTO) => {
        const note = mapNoteFromDTO(data)
        setNote(note)
      })
  }, [id])

  return note
}

import { useEffect, useState } from "react"
import type { Note, NoteDTO } from "../types"
import { mapNoteFromDTO } from "../utils"
import { useAuthContext } from "./useAuthContext"

export function useNote(id: string) {
  const { user } = useAuthContext()
  const [note, setNote] = useState<Note | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    fetch(`http://localhost:3000/notes/${id}`)
      .then((res) => {
        if (!res.ok) return null
        return res.json()
      })
      .then((data: NoteDTO | null) => {
        if (data && data.authorId === user!.id) {
          setNote(mapNoteFromDTO(data))
        } else {
          setNote(null)
        }
      })
      .finally(() => setIsLoading(false))
  }, [id])

  return { note, isLoading }
}

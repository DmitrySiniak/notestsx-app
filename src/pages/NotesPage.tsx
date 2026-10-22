import { useEffect, useState } from "react"
import type { Note, NoteDTO, NoteFilters } from "../types"
import CreateNoteForm from "../components/CreateNoteForm"
import NoteList from "../components/NoteList"
import { mapNoteFromDTO } from "../utils"
import styles from "./NotesPage.module.css"
import NoteFilterForm from "../components/NoteFilterForm"
import { useAuthContext } from "../hooks/useAuthContext"

export default function NotesPage() {
  const { user } = useAuthContext()
  const [notes, setNotes] = useState<Note[]>([])
  const [allTags, setAllTags] = useState<string[]>([])

  const [filters, setFilters] = useState<NoteFilters>({
    showHidden: () => {},
    sort: (params) => params.set("_sort", "-createdAt"),
    authorId: (params) => params.set("authorId", user!.id),
  })

  const handleFilterChange = (
    filter: string,
    fn: (params: URLSearchParams) => void,
  ) => {
    setFilters((prev) => ({
      ...prev,
      [filter]: fn,
    }))
  }

  function fetchAllTags() {
    fetch("http://localhost:3000/notes")
      .then((res) => res.json())
      .then((data: NoteDTO[]) => {
        const tags: string[] = []

        data.forEach((note) => {
          note.tags.forEach((tag) => {
            tags.push(tag)
          })
        })

        setAllTags(tags)
      })
  }

  useEffect(() => {
    fetchAllTags()
  }, [])

  useEffect(() => {
    const params = new URLSearchParams()
    Object.values(filters).forEach((fn) => fn(params))
    const query = params.toString() ? `?${params.toString()}` : ""

    fetch(`http://localhost:3000/notes${query}`)
      .then((res) => res.json())
      .then((data: NoteDTO[]) => {
        setNotes(data.map(mapNoteFromDTO))
      })
  }, [filters])

  function handleSubmit(note: Omit<Note, "id">) {
    fetch("http://localhost:3000/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(note),
    })
      .then((res) => res.json())
      .then((note: NoteDTO) => setNotes([mapNoteFromDTO(note), ...notes]))
      .then(fetchAllTags)
  }

  function handleDelete(id: string) {
    fetch(`http://localhost:3000/notes/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        const remainingNotes = notes.filter((note) => note.id !== id)
        setNotes(remainingNotes)
      })
      .then(fetchAllTags)
  }

  return (
    <div className={styles.app}>
      <h1 className={styles.title}>Notes</h1>

      <CreateNoteForm onSubmit={handleSubmit} />
      <NoteFilterForm allTags={allTags} onFilterChange={handleFilterChange} />
      {notes.length > 0 ? (
        <NoteList notes={notes} onDelete={handleDelete} />
      ) : (
        <h1 className={styles.emptyMessage}>Заметок не найдено</h1>
      )}
    </div>
  )
}

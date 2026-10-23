import { useEffect, useState } from "react"
import type { Note, NoteDTO, NoteFilters } from "../types"
import NoteList from "../components/NoteList"
import { mapNoteFromDTO } from "../utils"
import styles from "./NotesPage.module.css"
import NoteFilterForm from "../components/NoteFilterForm"
import { useAuthContext } from "../hooks/useAuthContext"
import { Link } from "react-router"

export default function NotesPage() {
  const { user, setUser } = useAuthContext()
  const [notes, setNotes] = useState<Note[]>([])
  const [uniqueTags, setUniqueTags] = useState<string[]>([])

  const [filters, setFilters] = useState<NoteFilters>({
    showHidden: () => {},
    sort: (params) => params.set("_sort", "-createdAt"),
    authorId: (params) => params.set("authorId", user!.id),
  })

  const handleFilterChange = (
    filter: string,
    fn: (params: URLSearchParams) => void,
  ) => {
    setFilters((prev) => ({ ...prev, [filter]: fn }))
  }

  function fetchAllTags() {
    fetch(`http://localhost:3000/notes?authorId=${user!.id}`)
      .then((res) => res.json())
      .then((data: NoteDTO[]) => {
        const tags: string[] = []
        data.forEach((note) => {
          note.tags.forEach((tag) => {
            tags.push(tag)
          })
        })
        setUniqueTags([...new Set(tags)])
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

  function handleDelete(id: string) {
    fetch(`http://localhost:3000/notes/${id}`, { method: "DELETE" })
      .then(() => {
        const remainingNotes = notes.filter((note) => note.id !== id)
        setNotes(remainingNotes)
      })
      .then(fetchAllTags)
  }
  return (
    <div className={styles.app}>
      <h1 className={styles.title}>Notes</h1>
      <Link to="/">Notes</Link>
      <button onClick={() => setUser(null)}>Logout</button>
      <Link to="/notes/new">Новая заметка</Link>
      <NoteFilterForm
        uniqueTags={uniqueTags}
        onFilterChange={handleFilterChange}
      />
      {notes.length > 0 ? (
        <NoteList notes={notes} onDelete={handleDelete} />
      ) : (
        <h1 className={styles.emptyMessage}>Заметок не найдено</h1>
      )}
    </div>
  )
}

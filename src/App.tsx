import { useEffect, useState } from "react"
import type { Note, NoteDTO, NoteFilters } from "./types"
import CreateNoteForm from "./CreateNoteForm"
import NoteList from "./NoteList"
import { mapNoteFromDTO } from "./utils"
import styles from "./App.module.css"
import NoteFilterForm from "./NoteFilterForm"

export default function App() {
  const [notes, setNotes] = useState<Note[]>([])
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const uniqueTags: string[] = []

  for (const note of notes) {
    for (const tag of note.tags) {
      if (!uniqueTags.includes(tag)) {
        uniqueTags.push(tag)
      }
    }
  }

  const [filters, setFilters] = useState<NoteFilters>({
    showHidden: () => {},
    sort: (params) => params.set("_sort", "-createdAt"),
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

  useEffect(() => {
    const params = new URLSearchParams()
    Object.values(filters).forEach((fn) => fn(params))
    const query = params.toString() ? `?${params.toString()}` : ""

    fetch(`http://localhost:3000/notes${query}`)
      .then((res) => res.json())
      .then((data: NoteDTO[]) => setNotes(data.map(mapNoteFromDTO)))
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
  }

  function handleDelete(id: string) {
    fetch(`http://localhost:3000/notes/${id}`, {
      method: "DELETE",
    }).then(() => {
      const remainingNotes = notes.filter((note) => note.id !== id)
      setNotes(remainingNotes)

      setSelectedTags((prev) =>
        prev.filter((tag) =>
          remainingNotes.some((note) => note.tags.includes(tag)),
        ),
      )
    })
  }

  const filteredNotes =
    selectedTags.length === 0
      ? notes
      : notes.filter((note) =>
          note.tags.some((tag) => selectedTags.includes(tag)),
        )

  return (
    <div className={styles.app}>
      <h1 className={styles.title}>Notes</h1>

      <CreateNoteForm onSubmit={handleSubmit} />

      <NoteFilterForm
        onFilterChange={handleFilterChange}
        uniqueTags={uniqueTags}
        selectedTags={selectedTags}
        onSelectedTagsChange={setSelectedTags}
      />

      {filteredNotes.length > 0 ? (
        <NoteList notes={filteredNotes} onDelete={handleDelete} />
      ) : (
        <h1>Заметок не найдено.</h1>
      )}
    </div>
  )
}

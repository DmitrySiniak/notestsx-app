import { useEffect, useState } from "react"
import type { Note, NoteDTO } from "./types"
import CreateNoteForm from "./CreateNoteForm"
import NoteList from "./NoteList"
import { mapNoteFromDTO } from "./utils"
import styles from "./App.module.css"

export default function App() {
  const [notes, setNotes] = useState<Note[]>([])

  useEffect(() => {
    fetch("http://localhost:3000/notes")
      .then((res) => res.json())
      .then((data: NoteDTO[]) => setNotes(data.map(mapNoteFromDTO)))
  }, [])

  function handleSubmit(note: Note) {
    fetch("http://localhost:3000/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(note),
    })
      .then((res) => res.json())
      .then((note: NoteDTO) => setNotes([...notes, mapNoteFromDTO(note)]))
  }

  function handleDelete(id: string) {
    fetch(`http://localhost:3000/notes/${id}`, {
      method: "DELETE",
    }).then(() => {
      const filteredNotes = notes.filter((note) => note.id !== id)
      setNotes(filteredNotes)
    })
  }

  return (
    <div className={styles.app}>
      <h1 className={styles.title}>Notes</h1>
      <CreateNoteForm onSubmit={handleSubmit} />
      <NoteList notes={notes} onDelete={handleDelete} />
    </div>
  )
}

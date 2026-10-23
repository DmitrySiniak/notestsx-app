import { useNavigate, useParams } from "react-router"
import CreateNoteForm from "../components/CreateNoteForm"
import { useNote } from "../hooks/useNoteContext"
import type { Note } from "../types"

export default function EditNotePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const note = useNote(id!)

  function handleSubmit(updated: Omit<Note, "id">) {
    fetch(`http://localhost:3000/notes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    }).then(() => navigate(`/notes/${id}`))
  }

  if (!note) return <div>Заметка не найдена</div>

  return (
    <div>
      <div>Edit Page</div>
      <CreateNoteForm onSubmit={handleSubmit} editingNote={note} />
    </div>
  )
}

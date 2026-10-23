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
      <h1 className="text-2xl font-bold mb-6">Редактировать заметку</h1>
      <CreateNoteForm onSubmit={handleSubmit} editingNote={note} />
    </div>
  )
}

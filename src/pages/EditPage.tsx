import { useNavigate, useParams } from "react-router"
import CreateNoteForm from "../components/CreateNoteForm"
import { useNote } from "../hooks/useNoteContext"
import type { Note } from "../types"

export default function EditNotePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { note, isLoading } = useNote(id!)

  function handleSubmit(updated: Omit<Note, "id">) {
    fetch(`http://localhost:3000/notes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    }).then(() => navigate(`/notes/${id}`))
  }

  if (isLoading) {
    return (
      <div className="flex justify-center mt-10">
        <div className="size-10 animate-spin rounded-full border-4 border-gray-200 border-t-violet-600" />
      </div>
    )
  }

  if (!note) return <p className="text-gray-500">Заметка не найдена</p>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Редактировать заметку</h1>
      <CreateNoteForm onSubmit={handleSubmit} editingNote={note} />
    </div>
  )
}

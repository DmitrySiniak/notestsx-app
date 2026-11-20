import CreateNoteForm from "../components/CreateNoteForm"
import type { Note } from "../types"
import { useNavigate } from "react-router"
import { useCreateNote } from "../hooks/useNoteMutations"

export default function CreateNotePage() {
  const navigate = useNavigate()
  const createMutation = useCreateNote()

  function handleSubmit(note: Omit<Note, "id">) {
    createMutation.mutate(note)
    navigate("/notes")
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Создать заметку</h1>
      <CreateNoteForm onSubmit={handleSubmit} />
    </div>
  )
}

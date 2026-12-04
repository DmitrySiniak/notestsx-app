import { useNavigate } from "react-router"
import { NoteForm, type NoteFormData } from "@/entities/note"
import { useAuthStore } from "@/entities/user"
import { useCreateNote } from "../hooks/useNoteMutations"

export default function CreateNotePage() {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const createMutation = useCreateNote()

  function handleSubmit(data: NoteFormData) {
    createMutation.mutate({
      ...data,
      authorId: user!.id,
      createdAt: new Date(),
    })
    navigate("/notes")
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Создать заметку</h1>
      <NoteForm onSubmit={handleSubmit} onCancel={() => navigate("/notes")} />
    </div>
  )
}

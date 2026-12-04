import { useNavigate, useParams } from "react-router"
import { useQuery } from "@tanstack/react-query"
import {
  fetchNote,
  NoteForm,
  type Note,
  type NoteFormData,
} from "@/entities/note"
import { useAuthStore } from "@/entities/user"
import { Spinner } from "@/shared/ui"
import { useUpdateNote } from "../hooks/useNoteMutations"

export default function EditNotePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const updateMutation = useUpdateNote()

  const { isLoading, error, data } = useQuery<Note | null>({
    queryKey: ["note", id],
    queryFn: ({ signal }) => fetchNote({ signal, id: id! }),
    staleTime: 1000 * 60 * 5,
    enabled: !!id,
  })

  const note = data && data.authorId === user!.id ? data : null

  if (isLoading) {
    return <Spinner />
  }

  if (error) {
    return (
      <p className="text-gray-500 dark:text-gray-400">
        Ошибка: {error.message}
      </p>
    )
  }

  if (!note) {
    return (
      <p className="text-gray-500 dark:text-gray-400">Заметка не найдена</p>
    )
  }

  const handleSubmit = (formData: NoteFormData) => {
    updateMutation.mutate({
      id: id!,
      note: {
        ...formData,
        authorId: note.authorId,
        createdAt: note.createdAt,
      },
    })
    navigate(`/notes/${id}`)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Редактировать заметку</h1>
      <NoteForm
        onSubmit={handleSubmit}
        onCancel={() => navigate("/notes")}
        editingNote={note}
      />
    </div>
  )
}

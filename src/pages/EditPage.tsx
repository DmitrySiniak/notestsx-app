import { useNavigate, useParams } from "react-router"
import { useQuery } from "@tanstack/react-query"
import CreateNoteForm from "../components/CreateNoteForm"
import { fetchNote } from "../api"
import { useAuthStore } from "../stores/auth.state"
import { useUpdateNote } from "../hooks/useNoteMutations"
import type { Note } from "../types"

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

  function handleSubmit(updated: Omit<Note, "id">) {
    updateMutation.mutate({ id: id!, note: updated })
    navigate(`/notes/${id}`)
  }

  if (isLoading) {
    return (
      <div className="flex justify-center mt-10">
        <div className="size-10 animate-spin rounded-full border-4 border-gray-200 border-t-violet-600" />
      </div>
    )
  }

  if (error) {
    return (
      <p className="text-gray-500 dark:text-gray-400">
        Ошибка: {error.message}
      </p>
    )
  }

  if (!note)
    return (
      <p className="text-gray-500 dark:text-gray-400">Заметка не найдена</p>
    )

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Редактировать заметку</h1>
      <CreateNoteForm onSubmit={handleSubmit} editingNote={note} />
    </div>
  )
}

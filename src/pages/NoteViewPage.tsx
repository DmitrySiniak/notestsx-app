import { Link, useNavigate, useParams } from "react-router"
import { useQuery } from "@tanstack/react-query"
import type { Note } from "../types"
import { fetchNote } from "../api"
import { useAuthStore } from "../stores/auth.state"
import { useDeleteNote } from "../hooks/useNoteMutations"

export default function NoteViewPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const deleteMutation = useDeleteNote()

  const { isLoading, error, data } = useQuery<Note | null>({
    queryKey: ["note", id],
    queryFn: ({ signal }) => fetchNote({ signal, id: id! }),
    staleTime: 1000 * 60 * 5,
    enabled: !!id,
  })

  const note = data && data.authorId === user!.id ? data : null

  function handleDelete() {
    deleteMutation.mutate(id!)
    navigate("/notes")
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
      <Link
        to="/notes"
        className="text-sm text-violet-600 dark:text-violet-400"
      >
        ← Назад к заметкам
      </Link>

      <div className="bg-white dark:bg-gray-800 border rounded-lg p-6 mt-4">
        <h1 className="text-2xl font-bold">{note.title}</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {note.createdAt.toLocaleDateString()}
        </p>

        <p className="mt-4 whitespace-pre-wrap">{note.content}</p>

        <p className="text-sm text-violet-600 dark:text-violet-400 mt-4">
          {note.tags.join(", ")}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {note.hidden ? "Hidden" : "Visible"}
        </p>

        <div className="flex gap-4 text-sm mt-4">
          <Link
            to={`/notes/${id}/edit`}
            className="text-violet-600 dark:text-violet-400"
          >
            Редактировать
          </Link>
          <button onClick={handleDelete} className="text-red-500">
            Удалить
          </button>
        </div>
      </div>
    </div>
  )
}

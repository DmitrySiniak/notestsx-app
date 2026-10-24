import { Link, useNavigate, useParams } from "react-router"
import { useNote } from "../hooks/useNoteContext"

export default function NoteViewPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { note, isLoading } = useNote(id!)

  function handleDelete() {
    fetch(`http://localhost:3000/notes/${id}`, { method: "DELETE" }).then(() =>
      navigate("/notes"),
    )
  }

  if (isLoading) {
    return (
      <div className="flex justify-center mt-10">
        <div className="size-10 animate-spin rounded-full border-4 border-gray-200 border-t-violet-600" />
      </div>
    )
  }

  if (!note) return <p className="text-5xl font-bold">Заметка не найдена</p>

  return (
    <div>
      <div className="bg-white border rounded-lg p-6 mt-4">
        <h1 className="text-2xl font-bold">{note.title}</h1>
        <p className="text-sm text-gray-500">
          {note.createdAt.toLocaleDateString()}
        </p>

        <p className="mt-4 whitespace-pre-wrap">{note.content}</p>

        <p className="text-sm text-violet-600 mt-4">{note.tags.join(", ")}</p>
        <p className="text-sm text-gray-500">
          {note.hidden ? "Hidden" : "Visible"}
        </p>

        <div className="flex gap-4 text-sm mt-4">
          <Link to={`/notes/${id}/edit`} className="text-violet-600">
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

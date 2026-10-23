import { Link } from "react-router"
import type { Note } from "../types"

interface Props {
  note: Note
  onDelete: (id: string) => void
}

function handleDelete(note: Note, onDelete: (id: string) => void) {
  const isConfirmed = window.confirm("Вы уверены, что хотите удалить заметку?")

  if (isConfirmed) {
    onDelete(note.id)
  }
}

export default function NoteCard({ note, onDelete }: Props) {
  return (
    <div className="bg-white border rounded-lg p-5">
      <h2 className="text-lg font-semibold">
        <Link to={`/notes/${note.id}`}>{note.title}</Link>
      </h2>

      <p className="text-sm text-gray-500">
        {note.createdAt.toLocaleDateString()}
      </p>

      <p className="mt-2">{note.content}</p>

      <p className="text-sm text-violet-600 mt-2">{note.tags.join(", ")}</p>

      <p className="text-sm text-gray-500">
        {note.hidden ? "Hidden" : "Visible"}
      </p>

      <div className="flex justify-end gap-4 text-sm mt-3">
        <Link to={`/notes/${note.id}/edit`} className="text-violet-600">
          Редактировать
        </Link>

        <button
          className="text-red-500"
          onClick={() => handleDelete(note, onDelete)}
        >
          Удалить
        </button>
      </div>
    </div>
  )
}

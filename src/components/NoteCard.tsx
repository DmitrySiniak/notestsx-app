import { Link } from "react-router"
import type { Note } from "../types"
import { useFavoritesStore } from "../stores/favorites.state"
import { useToastStore } from "../stores/toast.state"
import { memo } from "react"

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

function NoteCard({ note, onDelete }: Props) {
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite)
  const isFavorite = useFavoritesStore((state) =>
    state.noteIds.includes(note.id),
  )
  const showToast = useToastStore((s) => s.showToast)

  return (
    <div className="bg-white dark:bg-gray-800 border rounded-lg p-5">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold">
          <Link to={`/notes/${note.id}`}>{note.title}</Link>
        </h2>

        <button
          type="button"
          aria-label={
            isFavorite ? "Убрать из избранного" : "Добавить в избранное"
          }
          className={`flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-xl transition-colors ${
            isFavorite
              ? "bg-amber-100 text-amber-500 hover:bg-amber-200"
              : "text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-amber-500"
          }`}
          onClick={() => {
            toggleFavorite(note.id)
            showToast(
              isFavorite
                ? `Заметка "${note.title}" удалена из избранного`
                : `Заметка "${note.title}" добавлена в избранное`,
            )
          }}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        {note.createdAt.toLocaleDateString()}
      </p>

      <p className="mt-2">{note.content}</p>

      <p className="text-sm text-violet-600 dark:text-violet-400 mt-2">
        {note.tags.join(", ")}
      </p>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        {note.hidden ? "Hidden" : "Visible"}
      </p>

      <div className="flex justify-end gap-4 text-sm mt-3">
        <Link
          to={`/notes/${note.id}/edit`}
          className="text-violet-600 dark:text-violet-400"
        >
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

export default memo(NoteCard)

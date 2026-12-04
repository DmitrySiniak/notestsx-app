import { Link } from "react-router"
import { NoteCard as NoteCardView, type Note } from "@/entities/note"
import { useFavoritesStore } from "../stores/favorites.state"
import { useToastStore } from "@/shared/lib"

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
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite)
  const isFavorite = useFavoritesStore((state) =>
    state.noteIds.includes(note.id),
  )
  const showToast = useToastStore((s) => s.showToast)

  return (
    <NoteCardView
      note={note}
      headerButton={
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
      }
      footerButtons={
        <>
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
        </>
      }
    />
  )
}

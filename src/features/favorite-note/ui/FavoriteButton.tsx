import type { Note } from "@/entities/note"
import { useToastStore } from "@/shared/lib"
import { useFavoritesStore } from "../model/favorites.state"

interface Props {
  note: Note
}

export default function FavoriteButton({ note }: Props) {
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite)

  const isFavorite = useFavoritesStore((state) =>
    state.noteIds.includes(note.id),
  )

  //const isFavorite = false
  const showToast = useToastStore((s) => s.showToast)

  return (
    <button
      type="button"
      aria-label={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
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
  )
}

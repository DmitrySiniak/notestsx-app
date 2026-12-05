import { Link } from "react-router"
import { NoteCard as NoteCardView, type Note } from "@/entities/note"
import { FavoriteButton } from "@/features/favorite-note"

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
    <NoteCardView
      note={note}
      headerButton={<FavoriteButton note={note} />}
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

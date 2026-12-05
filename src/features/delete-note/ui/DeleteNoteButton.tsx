import type { Note } from "@/entities/note"
import { useDeleteNote } from "../model/useDeleteNote"

interface Props {
  note: Note
  onDeleted?: () => void
}

export default function DeleteNoteButton({ note, onDeleted }: Props) {
  const deleteMutation = useDeleteNote()

  function handleClick() {
    const isConfirmed = window.confirm(
      "Вы уверены, что хотите удалить заметку?",
    )
    if (!isConfirmed) return

    deleteMutation.mutate(note.id)
    onDeleted?.()
  }

  return (
    <button className="text-red-500" onClick={handleClick}>
      Удалить
    </button>
  )
}

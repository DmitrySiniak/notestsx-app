import { Link } from "react-router"
import type { Note } from "../types"
import styles from "./NoteCard.module.css"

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
    <div className={styles.note}>
      <h2 className={styles.title}>
        <Link to={`/notes/${note.id}`}>{note.title}</Link>
      </h2>
      <p className={styles.content}>{note.content}</p>
      <p className={styles.date}>{note.createdAt.toLocaleDateString()}</p>
      <p>{note.hidden ? "Hidden" : "Visible"}</p>
      <p className={styles.tags}>{note.tags.join(", ")}</p>
      <Link to={`/notes/${note.id}/edit`}>Edit</Link>

      <button
        className={styles.deleteButton}
        onClick={() => handleDelete(note, onDelete)}
      >
        Delete
      </button>
    </div>
  )
}

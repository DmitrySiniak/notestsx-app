import type { Note } from "./types"
import styles from "./NoteCard.module.css"

interface Props {
  note: Note
  onDelete: (id: string) => void
}

export default function NoteCard({ note, onDelete }: Props) {
  return (
    <div className={styles.note}>
      <h2 className={styles.title}>{note.title}</h2>
      <p className={styles.content}>{note.content}</p>
      <p className={styles.date}>{note.createdAt.toLocaleDateString()}</p>
      <p>{note.hidden ? "Hidden" : "Visible"}</p>
      <p className={styles.tags}>{note.tags.join(", ")}</p>

      <button className={styles.deleteButton} onClick={() => onDelete(note.id)}>
        Delete
      </button>
    </div>
  )
}

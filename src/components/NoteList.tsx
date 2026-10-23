import type { Note } from "../types"
import NoteCard from "./NoteCard"

interface Props {
  notes: Note[]
  onDelete: (id: string) => void
}

function NoteList({ notes, onDelete }: Props) {
  return (
    <div className="space-y-4 mt-6">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onDelete={onDelete} />
      ))}
    </div>
  )
}

export default NoteList

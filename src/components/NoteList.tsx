import type { Note } from "../types"
import NoteCard from "./NoteCard"

interface Props {
  notes: Note[]
  onDelete: (id: string) => void
}

function NoteList({ notes, onDelete }: Props) {
  return (
    <>
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onDelete={onDelete} />
      ))}
    </>
  )
}

export default NoteList

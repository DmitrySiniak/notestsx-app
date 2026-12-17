export type { Note, NoteDTO, NoteFilters } from "./model/types"
export { mapNoteFromDTO } from "./lib/mapNoteFromDTO"

export {
  fetchNotes,
  buildFetchNotesParams,
  fetchNote,
  fetchTags,
  createNote,
  updateNote,
  deleteNote,
  type NotesPage,
} from "./api/noteAPI"

export {
  savePreviousNotes,
  restorePreviousNotes,
  changeNotes,
  findTitle,
  refreshNotes,
  type NotesCache,
} from "./model/queries"
export { default as NoteCard } from "./ui/NoteCard"
export { default as NoteForm } from "./ui/NoteForm"
export type { NoteFormData } from "./ui/NoteForm"

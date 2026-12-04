export type { Note, NoteDTO, NoteFilters } from "./model/types"
export { mapNoteFromDTO } from "./lib/mapNoteFromDTO"

export {
  getFilterParams,
  fetchNotes,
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

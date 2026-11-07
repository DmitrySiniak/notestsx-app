import type { NoteDTO, NoteFilters } from "./types"
import { mapNoteFromDTO } from "./utils"

const API_URL = import.meta.env.VITE_API_URL

export const fetchNotes = async ({
  signal,
  filters,
}: {
  signal: AbortSignal
  filters: NoteFilters
}) => {
  const params = new URLSearchParams()
  Object.values(filters).forEach((fn) => fn(params))
  const query = params.toString() ? `?${params.toString()}` : ""

  const data = await get<NoteDTO[]>(`/notes${query}`, {
    signal,
  })
  return data.map(mapNoteFromDTO)
}

export const fetchNote = async ({
  signal,
  id,
}: {
  id: string
  signal: AbortSignal
}) => {
  const data = await get<NoteDTO>(`/notes/${id}`, {
    signal,
  })
  return mapNoteFromDTO(data)
}

async function get<T>(url: string, { signal }: { signal: AbortSignal }) {
  const response = await fetch(API_URL + url, { signal })
  return response.json() as Promise<T>
}

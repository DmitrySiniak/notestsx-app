import type { Note, NoteDTO, NoteFilters } from "../model/types"
import { mapNoteFromDTO } from "../lib/mapNoteFromDTO"
import { API_URL, get, send } from "@/shared/api"

export const DEFAULT_PER_PAGE = 2

export type NotesPage = Awaited<ReturnType<typeof fetchNotes>>

function toBackendParams(filters: NoteFilters, authorId: string) {
  const params = new URLSearchParams()

  params.set("authorId", authorId)
  params.set("_sort", "createdAt")
  params.set("_order", filters.get("sort") === "oldest" ? "asc" : "desc")

  const search = filters.get("search")
  if (search) params.set("title_like", search)

  if (filters.get("showHidden") === "false") params.set("hidden", "false")

  filters.getAll("tags").forEach((tag) => params.append("tags_like", tag))

  return params
}

export const fetchNotes = async ({
  signal,
  filters,
  authorId,
  page,
}: {
  signal: AbortSignal
  filters: NoteFilters
  authorId: string
  page: number
}) => {
  const perPage = Number(filters.get("perPage")) || DEFAULT_PER_PAGE
  const params = toBackendParams(filters, authorId)
  params.set("_page", page.toString())
  params.set("_limit", perPage.toString())

  const response = await fetch(`${API_URL}/notes?${params.toString()}`, {
    signal,
  })
  if (!response.ok) throw new Error(`Ошибка запроса: ${response.status}`)

  const total = Number(response.headers.get("X-Total-Count"))
  const notes = (await response.json()) as NoteDTO[]

  return {
    data: notes.map(mapNoteFromDTO),
    next: page * perPage < total ? page + 1 : null,
  }
}
export const fetchNote = async ({
  signal,
  id,
}: {
  id: string
  signal: AbortSignal
}) => {
  const response = await fetch(`${API_URL}/notes/${id}`, { signal })
  if (response.status === 404) return null
  if (!response.ok) throw new Error("Не удалось загрузить заметку")
  return mapNoteFromDTO((await response.json()) as NoteDTO)
}

export const fetchTags = async ({
  signal,
  authorId,
}: {
  signal: AbortSignal
  authorId: string
}) => {
  const data = await get<NoteDTO[]>(`/notes?authorId=${authorId}`, { signal })
  return [...new Set(data.flatMap((note) => note.tags))]
}

export const createNote = (note: Omit<Note, "id">) =>
  send("POST", "/notes", note)

export const updateNote = ({
  id,
  note,
}: {
  id: string
  note: Omit<Note, "id">
}) => send("PATCH", `/notes/${id}`, note)

export const deleteNote = (id: string) => send("DELETE", `/notes/${id}`)

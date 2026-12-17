import type { User } from "@/entities/user"
import type { Note, NoteDTO } from "../model/types"
import { mapNoteFromDTO } from "../lib/mapNoteFromDTO"
import { API_URL, get, send } from "@/shared/api"

interface NotesResponsePaginated {
  data: NoteDTO[]
  first: number
  last: number
  next: number | null
  prev: number | null
  items: number
  pages: number
}

export type NotesPage = Awaited<ReturnType<typeof fetchNotes>>

export const fetchNotes = async ({
  signal,
  filters,
  page,
  user,
}: {
  filters: URLSearchParams
  signal: AbortSignal
  user: User
  page: number
}) => {
  const params = buildFetchNotesParams(filters, page, user)
  const query = params.toString() ? `?${params.toString()}` : ""

  const body = await get<NotesResponsePaginated>(`/notes${query}`, { signal })
  return {
    ...body,
    data: body.data.map(mapNoteFromDTO),
  }
}

export function buildFetchNotesParams(
  filters: URLSearchParams,
  page: number,
  user: User,
) {
  const params = new URLSearchParams()
  params.set("_page", page.toString())
  params.set("_per_page", filters.get("per_page") || "2")
  params.set("authorId", user.id)
  params.set("_sort", filters.get("_sort") || "-createdAt")
  if (filters.get("show_hidden") === "false") {
    params.set("hidden", "false")
  }

  const search = filters.get("search")
  if (search) {
    const where = {
      or: [{ content: { contains: search } }, { title: { contains: search } }],
    }
    params.set("_where", JSON.stringify(where))
  }
  return params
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

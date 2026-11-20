import type { Note, NoteDTO, NoteFilters, User } from "./types"
import { mapNoteFromDTO } from "./utils"

const API_URL = import.meta.env.VITE_API_URL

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

export function getFilterParams(filters: NoteFilters) {
  const params = new URLSearchParams()
  Object.values(filters).forEach((fn) => fn(params))
  return params
}

export const fetchNotes = async ({
  signal,
  filters,
  page,
}: {
  signal: AbortSignal
  filters: NoteFilters
  page: number
}) => {
  const params = getFilterParams(filters)
  params.set("_page", page.toString())
  params.set("_per_page", "2")

  const body = await get<NotesResponsePaginated>(
    `/notes?${params.toString()}`,
    {
      signal,
    },
  )
  return {
    ...body,
    data: body.data.map(mapNoteFromDTO),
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
  if (response.status === 404) return null // такой заметки нет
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

export const login = async ({
  email,
  password,
}: {
  email: string
  password: string
}) => {
  const params = new URLSearchParams({ email, password })
  const users = await get<User[]>(`/users?${params.toString()}`)
  if (users.length === 0) throw new Error("Неверный email или пароль")
  return users[0]
}

export const emailExists = async (email: string) => {
  const params = new URLSearchParams({ email })
  const users = await get<User[]>(`/users?${params.toString()}`)
  return users.length > 0
}

export const registerUser = ({
  email,
  password,
}: {
  email: string
  password: string
}) => send<User>("POST", "/users", { email, password })

async function get<T>(url: string, { signal }: { signal?: AbortSignal } = {}) {
  const response = await fetch(API_URL + url, { signal })
  if (!response.ok) throw new Error(`Ошибка запроса: ${response.status}`)
  return response.json() as Promise<T>
}

async function send<T = unknown>(
  method: "POST" | "PATCH" | "DELETE",
  url: string,
  body?: unknown,
) {
  const response = await fetch(API_URL + url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!response.ok) throw new Error(`Ошибка запроса: ${response.status}`)
  return response.json() as Promise<T>
}

import { useEffect, useState } from "react"
import type { Note, NoteDTO, NoteFilters } from "../types"
import NoteList from "../components/NoteList"
import { mapNoteFromDTO } from "../utils"
import NoteFilterForm from "../components/NoteFilterForm"
import { useAuthContext } from "../hooks/useAuthContext"
import { Link } from "react-router"

export default function NotesPage() {
  const { user } = useAuthContext()
  const [notes, setNotes] = useState<Note[]>([])
  const [uniqueTags, setUniqueTags] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const [filters, setFilters] = useState<NoteFilters>({
    showHidden: () => {},
    sort: (params) => params.set("_sort", "-createdAt"),
    authorId: (params) => params.set("authorId", user!.id),
  })

  const handleFilterChange = (
    filter: string,
    fn: (params: URLSearchParams) => void,
  ) => {
    setFilters((prev) => ({ ...prev, [filter]: fn }))
  }

  function fetchAllTags() {
    fetch(`http://localhost:3000/notes?authorId=${user!.id}`)
      .then((res) => res.json())
      .then((data: NoteDTO[]) => {
        const tags: string[] = []
        data.forEach((note) => {
          note.tags.forEach((tag) => {
            tags.push(tag)
          })
        })
        setUniqueTags([...new Set(tags)])
      })
  }

  useEffect(() => {
    fetchAllTags()
  }, [])

  useEffect(() => {
    setIsLoading(true)

    const params = new URLSearchParams()
    Object.values(filters).forEach((fn) => fn(params))
    const query = params.toString() ? `?${params.toString()}` : ""

    fetch(`http://localhost:3000/notes${query}`)
      .then((res) => res.json())
      .then((data: NoteDTO[]) => {
        setNotes(data.map(mapNoteFromDTO))
      })
      .finally(() => setIsLoading(false))
  }, [filters])

  function handleDelete(id: string) {
    fetch(`http://localhost:3000/notes/${id}`, { method: "DELETE" })
      .then(() => {
        const remainingNotes = notes.filter((note) => note.id !== id)
        setNotes(remainingNotes)
      })
      .then(fetchAllTags)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Мои заметки</h1>

        <Link
          to="/notes/new"
          className="bg-violet-600 text-white rounded-lg px-4 py-2 text-sm hover:bg-violet-700"
        >
          Создать заметку
        </Link>
      </div>

      <NoteFilterForm
        uniqueTags={uniqueTags}
        onFilterChange={handleFilterChange}
      />

      {isLoading ? (
        <div className="flex justify-center mt-10">
          <div className="size-10 animate-spin rounded-full border-4 border-gray-200 border-t-violet-600" />
        </div>
      ) : notes.length > 0 ? (
        <NoteList notes={notes} onDelete={handleDelete} />
      ) : (
        <p className="text-center text-gray-500 mt-10">Заметок не найдено</p>
      )}
    </div>
  )
}

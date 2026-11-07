import { useEffect, useState } from "react"
import type { NoteDTO, NoteFilters } from "../types"
import NoteList from "../components/NoteList"
import NoteFilterForm from "../components/NoteFilterForm"
import { useAuthContext } from "../hooks/useAuthContext"
import { Link } from "react-router"
import { useQueryClient } from "@tanstack/react-query"

export default function NotesPage() {
  const { user } = useAuthContext()
  const queryClient = useQueryClient()
  const [uniqueTags, setUniqueTags] = useState<string[]>([])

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

  function handleDelete(id: string) {
    fetch(`http://localhost:3000/notes/${id}`, { method: "DELETE" })
      .then(() => {
        queryClient.setQueryData<NoteDTO[]>(["notes"], (notes = []) =>
          notes.filter((note) => note.id !== id),
        )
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

      <NoteList filters={filters} onDelete={handleDelete} />
    </div>
  )
}

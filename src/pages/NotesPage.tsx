import { useEffect, useState } from "react"
import type { Note, NoteDTO, NoteFilters } from "../types"
import NoteList from "../components/NoteList"
import NoteFilterForm from "../components/NoteFilterForm"
import { useAuthContext } from "../hooks/useAuthContext"
import { Link } from "react-router"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { fetchNotes } from "../api"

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

  const {
    isLoading,
    error,
    data: notes,
    refetch,
  } = useQuery<Note[]>({
    queryKey: ["notes"],
    queryFn: ({ signal }) => fetchNotes({ signal, filters }),
  })

  useEffect(() => {
    refetch()
  }, [filters, refetch])

  function handleDelete(id: string) {
    fetch(`http://localhost:3000/notes/${id}`, { method: "DELETE" })
      .then(() => {
        const remainingNotes = notes!.filter((note) => note.id !== id)
        queryClient.setQueryData(["notes"], remainingNotes)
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
      ) : error ? (
        <p className="text-gray-500 mt-10">{error.message}</p>
      ) : notes!.length > 0 ? (
        <NoteList notes={notes!} onDelete={handleDelete} />
      ) : (
        <p className="text-center text-gray-500 mt-10">Заметок не найдено</p>
      )}
    </div>
  )
}

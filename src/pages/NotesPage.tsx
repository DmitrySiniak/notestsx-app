import { useState } from "react"
import type { NoteFilters } from "../types"
import NoteList from "../components/NoteList"
import NoteFilterForm from "../components/NoteFilterForm"
import { useAuthContext } from "../hooks/useAuthContext"
import { Link } from "react-router"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { deleteNote, fetchTags } from "../api"

export default function NotesPage() {
  const { user } = useAuthContext()
  const queryClient = useQueryClient()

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

  const { data: uniqueTags = [] } = useQuery({
    queryKey: ["tags", user!.id],
    queryFn: ({ signal }) => fetchTags({ signal, authorId: user!.id }),
  })

  function handleDelete(id: string) {
    deleteNote(id).then(() => {
      queryClient.invalidateQueries({ queryKey: ["notes"] })
      queryClient.invalidateQueries({ queryKey: ["tags"] })
    })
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

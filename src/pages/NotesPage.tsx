import { useState, useCallback } from "react"
import type { NoteFilters } from "../types"
import NoteList from "../components/NoteList"
import NoteFilterForm from "../components/NoteFilterForm"
import { useAuthStore } from "../stores/auth.state"
import { useDeleteNote } from "../hooks/useNoteMutations"
import { Link } from "react-router"
import { useQuery } from "@tanstack/react-query"
import { fetchTags } from "../api"
import useDebounce from "../hooks/useDebounce"

const emptyTags: string[] = []

export default function NotesPage() {
  const user = useAuthStore((s) => s.user)
  const deleteMutation = useDeleteNote()

  const [filters, setFilters] = useState<NoteFilters>({
    showHidden: () => {},
    sort: (params) => {
      params.set("_sort", "createdAt")
      params.set("_order", "desc")
    },
    authorId: (params) => params.set("authorId", user!.id),
  })

  const handleFilterChange = (
    filter: string,
    fn: (params: URLSearchParams) => void,
  ) => {
    setFilters((prev) => ({ ...prev, [filter]: fn }))
  }

  const { data: uniqueTags = emptyTags } = useQuery({
    queryKey: ["tags", user!.id],
    queryFn: ({ signal }) => fetchTags({ signal, authorId: user!.id }),
  })

  const { mutate } = deleteMutation
  const handleDelete = useCallback(
    (id: string) => {
      mutate(id)
    },
    [mutate],
  )

  const debouncedFilters = useDebounce(filters, 500)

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

      <NoteList filters={debouncedFilters} onDelete={handleDelete} />
    </div>
  )
}

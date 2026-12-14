import { Link, useSearchParams } from "react-router"
import { useQuery } from "@tanstack/react-query"
import { fetchTags } from "@/entities/note"
import { useAuthStore } from "@/entities/user"
import { NoteFilterForm } from "@/features/note-filter"
import { NoteList } from "@/widgets/note-list"

export default function NotesPage() {
  const user = useAuthStore((s) => s.user)
  const [filters, setSearchParams] = useSearchParams()

  const handleFilterChange = (update: (params: URLSearchParams) => void) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        update(next)
        return next
      },
      { replace: true },
    )
  }

  const { data: uniqueTags = [] } = useQuery({
    queryKey: ["tags", user!.id],
    queryFn: ({ signal }) => fetchTags({ signal, authorId: user!.id }),
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">
          <Link to="/notes">Мои заметки</Link>
        </h1>

        <Link
          to="/notes/new"
          className="bg-violet-600 text-white rounded-lg px-4 py-2 text-sm hover:bg-violet-700"
        >
          Создать заметку
        </Link>
      </div>

      <NoteFilterForm
        uniqueTags={uniqueTags}
        filters={filters}
        onFilterChange={handleFilterChange}
      />

      <NoteList filters={filters} />
    </div>
  )
}

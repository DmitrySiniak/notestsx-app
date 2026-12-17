import { Link, useSearchParams } from "react-router"
import { NoteFilterForm } from "@/features/note-filter"
import { NoteList } from "@/widgets/note-list"

export default function NotesPage() {
  const [filters, setFilters] = useSearchParams()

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

      <NoteFilterForm filters={filters} setFilters={setFilters} />

      <NoteList filters={filters} />
    </div>
  )
}

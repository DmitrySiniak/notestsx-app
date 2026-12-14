import type { ChangeEvent } from "react"
import { DEFAULT_PER_PAGE } from "@/entities/note"
import SearchInput from "./SearchInput"

interface Props {
  uniqueTags: string[]
  filters: URLSearchParams
  onFilterChange: (update: (params: URLSearchParams) => void) => void
}

const PER_PAGE_OPTIONS = [2, 10, 50]

export default function NoteFilterForm({
  uniqueTags,
  filters,
  onFilterChange,
}: Props) {
  const search = filters.get("search") ?? ""
  const showHidden = filters.get("showHidden") !== "false"
  const sort = filters.get("sort") ?? "newest"
  const perPage = filters.get("perPage") ?? String(DEFAULT_PER_PAGE)
  const selectedTags = filters.getAll("tags")

  const handleSearchChange = (value: string) => {
    onFilterChange((params) => {
      if (value) params.set("search", value)
      else params.delete("search")
    })
  }

  const handleShowHiddenChange = (e: ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked
    onFilterChange((params) => {
      if (checked) params.delete("showHidden")
      else params.set("showHidden", "false")
    })
  }

  const handleSortChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value
    onFilterChange((params) => params.set("sort", value))
  }

  const handlePerPageChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value
    onFilterChange((params) => params.set("perPage", value))
  }

  const handleTagToggle = (tag: string) => {
    onFilterChange((params) => {
      const current = params.getAll("tags")
      const next = current.includes(tag)
        ? current.filter((t) => t !== tag)
        : [...current, tag]

      params.delete("tags")
      next.forEach((t) => params.append("tags", t))
    })
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <SearchInput
        value={search}
        onChange={handleSearchChange}
        placeholder="Search notes..."
      />

      <select
        className="border rounded-lg p-2 bg-white dark:bg-gray-800"
        value={sort}
        onChange={handleSortChange}
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
      </select>

      <label className="flex items-center gap-2">
        Per page
        <select
          className="border rounded-lg p-2 bg-white dark:bg-gray-800"
          value={perPage}
          onChange={handlePerPageChange}
        >
          {PER_PAGE_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>

      <label className="flex items-center gap-3 text-lg cursor-pointer">
        <input
          type="checkbox"
          className="size-6 cursor-pointer"
          checked={showHidden}
          onChange={handleShowHiddenChange}
        />
        Show hidden
      </label>

      {uniqueTags.map((tag) => (
        <button
          key={tag}
          type="button"
          onClick={() => handleTagToggle(tag)}
          className={
            selectedTags.includes(tag)
              ? "bg-violet-600 text-white rounded-lg px-3 py-1 text-sm"
              : "bg-white dark:bg-gray-800 border rounded-lg px-3 py-1 text-sm"
          }
        >
          {tag}
        </button>
      ))}
    </div>
  )
}

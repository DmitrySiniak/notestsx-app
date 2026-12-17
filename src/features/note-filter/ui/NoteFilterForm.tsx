import type { ChangeEvent } from "react"
import Search from "./Search"

interface Props {
  filters: URLSearchParams
  setFilters: (fn: (prev: URLSearchParams) => URLSearchParams) => void
}

export default function NoteFilterForm({ filters, setFilters }: Props) {
  const handleSearchChange = (value: string) => {
    setFilters((prev) => {
      if (value.trim() === "") {
        prev.delete("search")
      } else {
        prev.set("search", value.trim())
      }
      return prev
    })
  }

  const handleShowHiddenChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => {
      if (e.target.checked) {
        prev.delete("show_hidden")
      } else {
        prev.set("show_hidden", "false")
      }
      return prev
    })
  }

  const handlePerPageChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => {
      prev.set("per_page", e.target.value)
      return prev
    })
  }

  const handleSortChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => {
      prev.set("_sort", e.target.value)
      return prev
    })
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Search
        placeholder="Search"
        value={filters.get("search") || ""}
        onChange={handleSearchChange}
      />
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={filters.get("show_hidden") !== "false"}
          onChange={handleShowHiddenChange}
        />
        Show Hidden
      </label>
      <label className="flex items-center gap-2">
        Per Page:
        <select
          className="border rounded-lg p-2 bg-white dark:bg-gray-800"
          value={filters.get("per_page") || "2"}
          onChange={handlePerPageChange}
        >
          <option value="2">2</option>
          <option value="10">10</option>
          <option value="500">500</option>
        </select>
      </label>
      <select
        aria-label="Sort"
        className="border rounded-lg p-2 bg-white dark:bg-gray-800"
        value={filters.get("_sort") || "-createdAt"}
        onChange={handleSortChange}
      >
        <option value="-createdAt">Newest</option>
        <option value="createdAt">Oldest</option>
      </select>
    </div>
  )
}

import React, { useEffect, useState } from "react"
import { memo } from "react"

interface Props {
  uniqueTags: string[]
  onFilterChange: (
    filter: string,
    fn: (params: URLSearchParams) => void,
  ) => void
}
function NoteFilterForm({ uniqueTags, onFilterChange }: Props) {
  const [search, setSearch] = useState("")
  const [showHidden, setShowHidden] = useState(true)
  const [sortType, setSortType] = useState("newest")
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  useEffect(() => {
    const updatedTags = selectedTags.filter((tag) => uniqueTags.includes(tag))

    if (updatedTags.length !== selectedTags.length) {
      setSelectedTags(updatedTags)
      onFilterChange("tags", (params) => {
        updatedTags.forEach((tag) => {
          params.append("tags_like", tag)
        })
      })
    }
  }, [uniqueTags])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.trim()
    setSearch(e.target.value)

    onFilterChange("search", (params) => {
      if (value) {
        params.set("title_like", value)
      }
    })
  }

  const handleShowHiddenChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked
    setShowHidden(checked)

    onFilterChange("showHidden", (params) => {
      if (!checked) {
        params.set("hidden", "false")
      }
    })
  }
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value
    setSortType(value)

    onFilterChange("sort", (params) => {
      const sortValue = value === "newest" ? "desc" : "asc"
      params.set("_sort", "createdAt")
      params.set("_order", sortValue)
    })
  }

  const handleTagsSort = (tag: string) => {
    let newTags: string[]

    if (selectedTags.includes(tag)) {
      newTags = selectedTags.filter((selectedTag) => selectedTag !== tag)
    } else {
      newTags = [...selectedTags, tag]
    }

    setSelectedTags(newTags)

    onFilterChange("tags", (params) => {
      newTags.forEach((selectedTag) => {
        params.append("tags_like", selectedTag)
      })
    })
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        type="text"
        className="border rounded-lg p-2 bg-white dark:bg-gray-800"
        placeholder="Search notes..."
        value={search}
        onChange={handleSearchChange}
      />

      <select
        className="border rounded-lg p-2 bg-white dark:bg-gray-800"
        value={sortType}
        onChange={handleSortChange}
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
      </select>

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
          onClick={() => handleTagsSort(tag)}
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

export default memo(NoteFilterForm)

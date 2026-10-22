import React, { useEffect, useState } from "react"
import styles from "./NoteFilterForm.module.css"

interface Props {
  allTags: string[]

  onFilterChange: (
    filter: string,
    fn: (params: URLSearchParams) => void,
  ) => void
}

export default function NoteFilterForm({ allTags, onFilterChange }: Props) {
  const [search, setSearch] = useState("")
  const [showHidden, setShowHidden] = useState(true)
  const [sortType, setSortType] = useState("newest")
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const uniqueTags = [...new Set(allTags)]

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
  }, [allTags])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
    onFilterChange("search", (params) => {
      const value = e.target.value.trim()
      if (value) {
        params.set("title_like", value)
      }
    })
  }

  const handleShowHiddenChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShowHidden(e.target.checked)
    onFilterChange("showHidden", (params) => {
      if (!e.target.checked) {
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
    <div className={styles.filtersContainer}>
      <div className={styles.filtersRow}>
        <input
          type="text"
          className={styles.input}
          placeholder="Search notes..."
          value={search}
          onChange={handleSearchChange}
        />

        <select
          className={styles.select}
          value={sortType}
          onChange={handleSortChange}
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
        </select>

        <label className={styles.checkboxLabel}>
          <input
            type="checkbox"
            className={styles.checkbox}
            checked={showHidden}
            onChange={handleShowHiddenChange}
          />
          Show hidden
        </label>

        {uniqueTags.map((tag) => (
          <button
            key={tag}
            type="button"
            className={`${styles.tagButton} ${
              selectedTags.includes(tag) ? styles.tagButtonActive : ""
            }`}
            onClick={() => handleTagsSort(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  )
}

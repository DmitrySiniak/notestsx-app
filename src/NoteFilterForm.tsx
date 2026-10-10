import React, { useState } from "react"
import styles from "./NoteFilterForm.module.css"

interface Props {
  onFilterChange: (
    filter: string,
    fn: (params: URLSearchParams) => void,
  ) => void

  uniqueTags: string[]
  selectedTags: string[]
  onSelectedTagsChange: (tags: string[]) => void
}

export default function NoteFilterForm({
  onFilterChange,
  uniqueTags,
  selectedTags,
  onSelectedTagsChange,
}: Props) {
  const [search, setSearch] = useState("")
  const [showHidden, setShowHidden] = useState(true)
  const [sortType, setSortType] = useState("newest")

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
    onFilterChange("search", (params) => {
      const value = e.target.value.trim()
      if (value) {
        params.set("title:contains", value)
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
      const sortValue = value === "newest" ? "-createdAt" : "createdAt"
      params.set("_sort", sortValue)
    })
  }

  const handleTagChange = (tag: string) => {
    if (selectedTags.includes(tag)) {
      const newTags = selectedTags.filter((selectedTag) => selectedTag !== tag)
      onSelectedTagsChange(newTags)
    } else {
      onSelectedTagsChange([...selectedTags, tag])
    }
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
      </div>

      {uniqueTags.length > 0 && (
        <div className={styles.tagsSection}>
          <p className={styles.tagsSectionTitle}>Filter by tags</p>

          <div className={styles.tagsList}>
            {uniqueTags.map((tag) => {
              const isSelected = selectedTags.includes(tag)

              return (
                <label
                  key={tag}
                  className={`${styles.tagLabel} ${isSelected ? styles.tagLabelActive : ""}`}
                >
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={isSelected}
                    onChange={() => handleTagChange(tag)}
                  />
                  {tag}
                </label>
              )
            })}

            {selectedTags.length > 0 && (
              <button
                type="button"
                className={styles.clearButton}
                onClick={() => onSelectedTagsChange([])}
              >
                Clear
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

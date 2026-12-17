import { useEffect, useState, type ChangeEvent } from "react"

interface Props {
  placeholder: string
  value: string
  onChange: (value: string) => void
}

export default function Search({ placeholder, value, onChange }: Props) {
  const [search, setSearch] = useState(value)
  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
    if (e.target.value.trim() !== value.trim()) {
      onChange(e.target.value.trim())
    }
  }

  useEffect(() => {
    if (search.trim() !== value.trim()) {
      setSearch(value)
    }
  }, [value])

  return (
    <input
      className="border rounded-lg p-2 bg-white dark:bg-gray-800"
      type="text"
      placeholder={placeholder}
      value={search}
      onChange={handleSearchChange}
    />
  )
}

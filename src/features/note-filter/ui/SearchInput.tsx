import { useEffect, useState } from "react"
import { useDebounce } from "@/shared/lib"

interface Props {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function SearchInput({ value, onChange, placeholder }: Props) {
  const [search, setSearch] = useState(value)
  const debouncedSearch = useDebounce(search, 500)

  useEffect(() => {
    setSearch((current) => (current.trim() === value ? current : value))
  }, [value])

  useEffect(() => {
    const trimmed = debouncedSearch.trim()
    if (trimmed !== value) onChange(trimmed)
  }, [debouncedSearch])

  return (
    <input
      type="text"
      className="border rounded-lg p-2 bg-white dark:bg-gray-800"
      placeholder={placeholder}
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  )
}

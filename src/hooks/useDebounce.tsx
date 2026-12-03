import { useEffect, useState } from "react"

export default function useDebounce<T>(value: T, delayMs: number = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setDebouncedValue(value), delayMs)

    return () => clearTimeout(id)
  }, [value, delayMs])

  return debouncedValue
}

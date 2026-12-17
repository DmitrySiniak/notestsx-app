import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { act, renderHook } from "@testing-library/react"
import useDebounced from "./use-debounced"

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

test("updates value only after delay", () => {
  const { result, rerender } = renderHook(
    ({ value }) => useDebounced(value, 500),
    { initialProps: { value: "a" } },
  )

  rerender({ value: "b" })
  act(() => vi.advanceTimersByTime(499))
  expect(result.current).toBe("a")

  act(() => vi.advanceTimersByTime(1))
  expect(result.current).toBe("b")
})

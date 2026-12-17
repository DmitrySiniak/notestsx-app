import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { useToastStore } from "./toast.state"

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

test("shows toast and removes it after 3 seconds", () => {
  useToastStore.getState().showToast("Привет")
  expect(useToastStore.getState().toasts).toHaveLength(1)

  vi.advanceTimersByTime(3000)
  expect(useToastStore.getState().toasts).toHaveLength(0)
})

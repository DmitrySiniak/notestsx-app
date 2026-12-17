import { expect, test } from "vitest"
import { useThemeStore } from "./theme.state"

test("toggles theme there and back", () => {
  useThemeStore.setState({ theme: "light" })

  useThemeStore.getState().toggleTheme()
  expect(useThemeStore.getState().theme).toBe("dark")

  useThemeStore.getState().toggleTheme()
  expect(useThemeStore.getState().theme).toBe("light")
})

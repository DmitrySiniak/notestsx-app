import { vi } from "vitest"
import { render } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type { User } from "@/entities/user"

interface Options {
  path?: string
  user?: User
}

/**
 * Mounts the real application at the given url. Modules are re-imported for
 * every call so the router, query cache and stores always start fresh.
 */
export async function renderApp({ path = "/", user }: Options = {}) {
  vi.resetModules()
  if (user) {
    localStorage.setItem("auth", JSON.stringify({ state: { user }, version: 0 }))
  }
  window.history.replaceState({}, "", path)

  const { default: App } = await import("@/app")
  return { events: userEvent.setup(), ...render(<App />) }
}

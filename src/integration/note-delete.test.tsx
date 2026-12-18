import { beforeEach, describe, expect, test, vi } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import { alice, installFakeApi } from "@/test-utils/fakeApi"
import { renderApp } from "@/test-utils/renderApp"

let api: ReturnType<typeof installFakeApi>

beforeEach(() => {
  api = installFakeApi()
})

describe("note deletion", () => {
  test("confirmed delete removes the note from list and server", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true)
    const { events } = await renderApp({ path: "/notes", user: alice })
    await screen.findByText("Books")

    await events.click(screen.getAllByRole("button", { name: "Удалить" })[0])

    await waitFor(() =>
      expect(screen.queryByText("Books")).not.toBeInTheDocument(),
    )
    expect(await screen.findByText('Заметка "Books" удалена')).toBeVisible()
    expect(api.db.notes.map((n) => n.id)).not.toContain("n4")
  })

  test("declined confirmation keeps the note", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(false)
    const { events } = await renderApp({ path: "/notes", user: alice })
    await screen.findByText("Books")

    await events.click(screen.getAllByRole("button", { name: "Удалить" })[0])

    expect(screen.getByText("Books")).toBeInTheDocument()
    expect(api.db.notes).toHaveLength(5)
  })

  test("failed delete brings the note back", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true)
    api.failOn("DELETE /notes")
    const { events } = await renderApp({ path: "/notes", user: alice })
    await screen.findByText("Books")

    await events.click(screen.getAllByRole("button", { name: "Удалить" })[0])

    await waitFor(() => expect(api.fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("/notes/n4"),
      expect.objectContaining({ method: "DELETE" }),
    ))
    expect(await screen.findByText("Books")).toBeInTheDocument()
  })
})

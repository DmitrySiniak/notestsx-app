import { beforeEach, describe, expect, test } from "vitest"
import { screen, within } from "@testing-library/react"
import { SHOW_FAVORITE_BUTTON } from "@/entities/note/model/config"
import { alice, installFakeApi } from "@/test-utils/fakeApi"
import { renderApp } from "@/test-utils/renderApp"

beforeEach(() => {
  installFakeApi()
})

describe("favorites and theme", () => {
  test.skipIf(!SHOW_FAVORITE_BUTTON)(
    "toggling a star shows a toast and survives reload",
    async () => {
      const { events, unmount } = await renderApp({
        path: "/notes",
        user: alice,
      })
      const card = (await screen.findByText("Books")).closest("div.border")!
      const star = within(card as HTMLElement).getByRole("button", {
        name: "Добавить в избранное",
      })

      await events.click(star)

      expect(
        await screen.findByText('Заметка "Books" добавлена в избранное'),
      ).toBeInTheDocument()
      expect(star).toHaveAccessibleName("Убрать из избранного")

      unmount()
      await renderApp({ path: "/notes", user: alice })
      await screen.findByText("Books")

      expect(
        screen.getByRole("button", { name: "Убрать из избранного" }),
      ).toBeInTheDocument()
    },
  )

  test("theme toggle switches the root class", async () => {
    const { events } = await renderApp({ path: "/", user: undefined })

    await events.click(screen.getByRole("button", { name: "Переключить тему" }))

    expect(document.documentElement).toHaveClass("dark")

    await events.click(screen.getByRole("button", { name: "Переключить тему" }))

    expect(document.documentElement).not.toHaveClass("dark")
  })
})

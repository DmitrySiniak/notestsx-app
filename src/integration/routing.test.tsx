import { beforeEach, describe, expect, test } from "vitest"
import { screen } from "@testing-library/react"
import { alice, installFakeApi } from "@/test-utils/fakeApi"
import { renderApp } from "@/test-utils/renderApp"

beforeEach(() => {
  installFakeApi()
})

describe("protected routes", () => {
  test("guest is redirected to login", async () => {
    await renderApp({ path: "/notes" })

    expect(
      await screen.findByRole("heading", { name: "Вход" }),
    ).toBeInTheDocument()
    expect(window.location.pathname).toBe("/login")
  })

  test("unknown url renders the 404 page", async () => {
    const { events } = await renderApp({ path: "/nope", user: alice })

    expect(screen.getByText("Страница не найдена")).toBeInTheDocument()

    await events.click(
      screen.getByRole("link", { name: "Вернуться к заметкам" }),
    )

    expect(await screen.findByText("Мои заметки")).toBeInTheDocument()
  })
})

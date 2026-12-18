import { beforeEach, describe, expect, test } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import { alice, installFakeApi } from "@/test-utils/fakeApi"
import { renderApp } from "@/test-utils/renderApp"

beforeEach(() => {
  installFakeApi()
})

describe("login flow", () => {
  test("landing page leads to the login form", async () => {
    const { events } = await renderApp({ path: "/" })

    await events.click(screen.getByRole("link", { name: "Войти" }))

    expect(screen.getByRole("heading", { name: "Вход" })).toBeInTheDocument()
  })

  test("existing user logs in and sees own notes", async () => {
    const { events } = await renderApp({ path: "/login" })

    await events.type(screen.getByPlaceholderText("Email"), alice.email)
    await events.type(screen.getByPlaceholderText("Пароль"), alice.password)
    await events.click(screen.getByRole("heading", { name: "Вход" }))
    await events.click(screen.getByRole("button", { name: "Войти" }))

    expect(await screen.findByText("Books")).toBeInTheDocument()
    expect(screen.getByText(`Signed as: ${alice.email}`)).toBeInTheDocument()
    expect(window.location.pathname).toBe("/notes")
    expect(screen.queryByText("Bob only")).not.toBeInTheDocument()
  })

  test("wrong password shows an error and keeps the form", async () => {
    const { events } = await renderApp({ path: "/login" })

    await events.type(screen.getByPlaceholderText("Email"), alice.email)
    await events.type(screen.getByPlaceholderText("Пароль"), "wrong")
    await events.click(screen.getByRole("heading", { name: "Вход" }))
    await events.click(screen.getByRole("button", { name: "Войти" }))

    expect(await screen.findByText("Неверный email или пароль")).toBeVisible()
    expect(window.location.pathname).toBe("/login")
  })

  test("submit stays disabled until both fields are filled", async () => {
    const { events } = await renderApp({ path: "/login" })

    expect(screen.getByRole("button", { name: "Войти" })).toBeDisabled()

    await events.type(screen.getByPlaceholderText("Email"), alice.email)
    await events.click(screen.getByRole("heading", { name: "Вход" }))

    expect(screen.getByRole("button", { name: "Войти" })).toBeDisabled()
  })

  test("logged in user is redirected away from login", async () => {
    await renderApp({ path: "/login", user: alice })

    expect(await screen.findByText("Мои заметки")).toBeInTheDocument()
    expect(window.location.pathname).toBe("/notes")
  })

  test("logout returns to the login page", async () => {
    const { events } = await renderApp({ path: "/notes", user: alice })

    await events.click(
      await screen.findByRole("button", { name: "Выйти из профиля" }),
    )

    await waitFor(() => expect(window.location.pathname).toBe("/login"))
    expect(screen.getByRole("heading", { name: "Вход" })).toBeInTheDocument()
  })
})

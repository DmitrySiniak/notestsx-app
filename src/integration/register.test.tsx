import { beforeEach, describe, expect, test } from "vitest"
import { screen } from "@testing-library/react"
import { alice, installFakeApi } from "@/test-utils/fakeApi"
import { renderApp } from "@/test-utils/renderApp"

let api: ReturnType<typeof installFakeApi>

beforeEach(() => {
  api = installFakeApi()
})

describe("registration", () => {
  test("new user registers and lands on empty notes", async () => {
    const { events } = await renderApp({ path: "/register" })

    await events.type(screen.getByPlaceholderText("Email"), "carol@mail.com")
    await events.type(
      screen.getByPlaceholderText("Пароль (минимум 8 символов)"),
      "longenough",
    )
    await events.type(
      screen.getByPlaceholderText("Повторите пароль"),
      "longenough",
    )
    await events.click(screen.getByRole("heading", { name: "Регистрация" }))
    await events.click(
      screen.getByRole("button", { name: "Зарегистрироваться" }),
    )

    expect(await screen.findByText("Заметок не найдено")).toBeInTheDocument()
    expect(screen.getByText("Signed as: carol@mail.com")).toBeInTheDocument()
    expect(api.db.users.at(-1)).toMatchObject({ email: "carol@mail.com" })
  })

  test("taken email is rejected", async () => {
    const { events } = await renderApp({ path: "/register" })

    await events.type(screen.getByPlaceholderText("Email"), alice.email)
    await events.click(screen.getByRole("heading", { name: "Регистрация" }))

    expect(await screen.findByText("Почта занята")).toBeInTheDocument()
  })

  test("short password is rejected", async () => {
    const { events } = await renderApp({ path: "/register" })

    await events.type(
      screen.getByPlaceholderText("Пароль (минимум 8 символов)"),
      "123",
    )
    await events.click(screen.getByRole("heading", { name: "Регистрация" }))

    expect(
      await screen.findByText("Пароль должен быть не короче 8 символов"),
    ).toBeInTheDocument()
  })

  test("different passwords are rejected", async () => {
    const { events } = await renderApp({ path: "/register" })

    await events.type(
      screen.getByPlaceholderText("Пароль (минимум 8 символов)"),
      "longenough",
    )
    await events.type(
      screen.getByPlaceholderText("Повторите пароль"),
      "different1",
    )
    await events.click(screen.getByRole("heading", { name: "Регистрация" }))

    expect(await screen.findByText("Пароли не совпадают")).toBeInTheDocument()
  })

  test("logged in user is redirected away from register", async () => {
    await renderApp({ path: "/register", user: alice })

    expect(await screen.findByText("Мои заметки")).toBeInTheDocument()
  })
})

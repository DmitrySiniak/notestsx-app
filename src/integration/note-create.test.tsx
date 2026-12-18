import { beforeEach, describe, expect, test } from "vitest"
import { screen } from "@testing-library/react"
import { alice, installFakeApi } from "@/test-utils/fakeApi"
import { renderApp } from "@/test-utils/renderApp"

let api: ReturnType<typeof installFakeApi>

beforeEach(() => {
  api = installFakeApi()
})

describe("note creation", () => {
  test("created note is saved, listed and announced", async () => {
    const { events } = await renderApp({ path: "/notes", user: alice })

    await events.click(
      await screen.findByRole("link", { name: "Создать заметку" }),
    )
    await events.type(screen.getByPlaceholderText("Add title"), "  Trip  ")
    await events.type(screen.getByPlaceholderText("Add content"), "pack bags")
    await events.type(screen.getByPlaceholderText("Add tags"), "travel, , fun")
    await events.click(screen.getByLabelText("Hidden"))
    await events.click(screen.getByRole("heading", { name: "Создать заметку" }))
    await events.click(screen.getByRole("button", { name: "Сохранить" }))

    expect(await screen.findByText("Trip")).toBeInTheDocument()
    expect(window.location.pathname).toBe("/notes")
    expect(
      await screen.findByText('Заметка "Trip" создана'),
    ).toBeInTheDocument()
    expect(api.db.notes.at(-1)).toMatchObject({
      authorId: alice.id,
      title: "Trip",
      content: "pack bags",
      tags: ["travel", "fun"],
      hidden: true,
    })
  })

  test("blank title blocks saving", async () => {
    const { events } = await renderApp({ path: "/notes/new", user: alice })

    await events.type(screen.getByPlaceholderText("Add title"), "   ")
    await events.click(screen.getByRole("heading", { name: "Создать заметку" }))

    expect(await screen.findByText("Title is required")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Сохранить" })).toBeDisabled()
  })

  test("more than five tags are rejected", async () => {
    const { events } = await renderApp({ path: "/notes/new", user: alice })

    await events.type(screen.getByPlaceholderText("Add tags"), "a,b,c,d,e,f")
    await events.click(screen.getByRole("heading", { name: "Создать заметку" }))

    expect(
      await screen.findByText("You can only add up to 5 tags"),
    ).toBeInTheDocument()
  })

  test("cancel goes back without saving", async () => {
    const { events } = await renderApp({ path: "/notes/new", user: alice })

    await events.click(screen.getByRole("button", { name: "Отмена" }))

    expect(await screen.findByText("Мои заметки")).toBeInTheDocument()
    expect(api.db.notes).toHaveLength(5)
  })

  test("server failure rolls the optimistic note back", async () => {
    api.failOn("POST /notes")
    const { events } = await renderApp({ path: "/notes/new", user: alice })

    await events.type(screen.getByPlaceholderText("Add title"), "Doomed")
    await events.click(screen.getByRole("heading", { name: "Создать заметку" }))
    await events.click(screen.getByRole("button", { name: "Сохранить" }))

    expect(await screen.findByText("Books")).toBeInTheDocument()
    expect(screen.queryByText("Doomed")).not.toBeInTheDocument()
  })
})

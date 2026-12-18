import { beforeEach, describe, expect, test } from "vitest"
import { screen } from "@testing-library/react"
import { alice, installFakeApi } from "@/test-utils/fakeApi"
import { renderApp } from "@/test-utils/renderApp"

beforeEach(() => {
  installFakeApi()
})

const titles = () =>
  screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)

describe("notes list", () => {
  test("shows newest notes first, only for the current user", async () => {
    await renderApp({ path: "/notes", user: alice })

    expect(await screen.findByText("Books")).toBeInTheDocument()
    expect(titles()).toEqual(["Books", "Secret diary"])
    expect(screen.queryByText("Bob only")).not.toBeInTheDocument()
  })

  test("loads more notes on demand", async () => {
    const { events } = await renderApp({ path: "/notes", user: alice })

    await events.click(await screen.findByRole("button", { name: "Показать ещё" }))

    expect(await screen.findByText("Groceries")).toBeInTheDocument()
    expect(titles()).toEqual(["Books", "Secret diary", "Work plan", "Groceries"])
    expect(
      screen.queryByRole("button", { name: "Показать ещё" }),
    ).not.toBeInTheDocument()
  })

  test("search narrows the list and is reflected in the url", async () => {
    const { events } = await renderApp({ path: "/notes", user: alice })
    await screen.findByText("Books")

    await events.type(screen.getByPlaceholderText("Search"), "milk")

    expect(await screen.findByText("Groceries")).toBeInTheDocument()
    expect(titles()).toEqual(["Groceries"])
    expect(window.location.search).toContain("search=milk")
  })

  test("search without matches shows the empty state", async () => {
    const { events } = await renderApp({ path: "/notes", user: alice })
    await screen.findByText("Books")

    await events.type(screen.getByPlaceholderText("Search"), "zzz")

    expect(await screen.findByText("Заметок не найдено")).toBeInTheDocument()
  })

  test("hidden notes can be filtered out", async () => {
    const { events } = await renderApp({ path: "/notes", user: alice })
    await screen.findByText("Secret diary")

    await events.click(screen.getByLabelText("Show Hidden"))

    expect(await screen.findByText("Work plan")).toBeInTheDocument()
    expect(titles()).toEqual(["Books", "Work plan"])
  })

  test("sort order and page size are applied from the controls", async () => {
    const { events } = await renderApp({ path: "/notes", user: alice })
    await screen.findByText("Books")

    await events.selectOptions(screen.getByLabelText("Per Page:"), "10")
    await events.selectOptions(screen.getByLabelText("Sort"), "createdAt")

    await screen.findByText("Groceries")
    expect(titles()).toEqual(["Groceries", "Work plan", "Secret diary", "Books"])
  })

  test("filters are restored from the url", async () => {
    await renderApp({
      path: "/notes?search=plan&show_hidden=false",
      user: alice,
    })

    expect(await screen.findByText("Work plan")).toBeInTheDocument()
    expect(screen.getByPlaceholderText("Search")).toHaveValue("plan")
    expect(screen.getByLabelText("Show Hidden")).not.toBeChecked()
  })

  test("failed request shows an error", async () => {
    const api = installFakeApi()
    api.failOn("GET /notes")

    await renderApp({ path: "/notes", user: alice })

    // react-query retries failed requests before surfacing the error
    expect(
      await screen.findByText(/Ошибка:/, {}, { timeout: 10_000 }),
    ).toBeInTheDocument()
  }, 15_000)
})

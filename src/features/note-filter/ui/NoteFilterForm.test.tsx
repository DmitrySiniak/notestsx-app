import { describe, expect, test } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import NoteFilterForm from "./NoteFilterForm"

async function change(initial: string, action: () => Promise<void>) {
  let result = ""
  render(
    <NoteFilterForm
      filters={new URLSearchParams(initial)}
      setFilters={(update) => {
        result = update(new URLSearchParams(initial)).toString()
      }}
    />,
  )

  await action()

  return result
}

describe("NoteFilterForm", () => {
  test("sets search", async () => {
    const result = await change("", () =>
      userEvent.type(screen.getByRole("textbox"), "a"),
    )

    expect(result).toBe("search=a")
  })

  test("removes empty search", async () => {
    const result = await change("search=a", () =>
      userEvent.clear(screen.getByRole("textbox")),
    )

    expect(result).toBe("")
  })

  test("hides hidden notes", async () => {
    const result = await change("", () =>
      userEvent.click(screen.getByLabelText("Show Hidden")),
    )

    expect(result).toBe("show_hidden=false")
  })

  test("shows hidden notes again", async () => {
    const result = await change("show_hidden=false", () =>
      userEvent.click(screen.getByLabelText("Show Hidden")),
    )

    expect(result).toBe("")
  })

  test("sets per_page", async () => {
    const result = await change("", () =>
      userEvent.selectOptions(screen.getByLabelText("Per Page:"), "10"),
    )

    expect(result).toBe("per_page=10")
  })

  test("sets _sort", async () => {
    const result = await change("", () =>
      userEvent.selectOptions(screen.getByLabelText("Sort"), "createdAt"),
    )

    expect(result).toBe("_sort=createdAt")
  })
})

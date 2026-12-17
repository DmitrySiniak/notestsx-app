import { expect, test, vi } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import NoteForm from "./NoteForm"

test("submits trimmed values and splits tags", async () => {
  const onSubmit = vi.fn()
  render(<NoteForm onSubmit={onSubmit} onCancel={() => {}} />)

  await userEvent.type(screen.getByPlaceholderText("Add title"), "  Title ")
  await userEvent.type(screen.getByPlaceholderText("Add tags"), "a, b,,")
  await userEvent.tab()
  await userEvent.click(screen.getByRole("button", { name: "Сохранить" }))

  await waitFor(() =>
    expect(onSubmit).toHaveBeenCalledWith({
      title: "Title",
      content: "",
      hidden: false,
      tags: ["a", "b"],
    }),
  )
})

test("shows error for more than 5 tags", async () => {
  render(<NoteForm onSubmit={() => {}} onCancel={() => {}} />)

  await userEvent.type(screen.getByPlaceholderText("Add tags"), "1,2,3,4,5,6")
  await userEvent.tab()

  expect(
    await screen.findByText("You can only add up to 5 tags"),
  ).toBeInTheDocument()
})

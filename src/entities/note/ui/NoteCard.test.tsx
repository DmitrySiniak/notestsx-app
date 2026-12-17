import { expect, test } from "vitest"
import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import NoteCard from "./NoteCard"

const note = {
  id: "1",
  authorId: "1",
  title: "Title",
  content: "Content",
  createdAt: new Date(),
  hidden: true,
  tags: ["a", "b"],
}

test("renders note with link to it", () => {
  render(
    <MemoryRouter>
      <NoteCard note={note} headerButton={null} footerButtons={null} />
    </MemoryRouter>,
  )

  expect(screen.getByRole("link", { name: "Title" })).toHaveAttribute(
    "href",
    "/notes/1",
  )
  expect(screen.getByText("Content")).toBeInTheDocument()
  expect(screen.getByText("a, b")).toBeInTheDocument()
  expect(screen.getByText("Hidden")).toBeInTheDocument()
})

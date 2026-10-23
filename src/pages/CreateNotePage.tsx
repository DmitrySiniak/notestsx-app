import CreateNoteForm from "../components/CreateNoteForm"
import type { Note } from "../types"
import { useNavigate } from "react-router"

export default function CreateNotePage() {
  const navigate = useNavigate()

  function handleSubmit(note: Omit<Note, "id">) {
    fetch("http://localhost:3000/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(note),
    }).then(() => navigate("/notes"))
  }

  return (
    <div>
      <div>Create Page</div>
      <CreateNoteForm onSubmit={handleSubmit} />
    </div>
  )
}

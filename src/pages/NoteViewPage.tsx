import { Link, useNavigate, useParams } from "react-router"
import { useNote } from "../hooks/useNoteContext"

export default function NoteViewPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const note = useNote(id!)

  function handleDelete() {
    fetch(`http://localhost:3000/notes/${id}`, { method: "DELETE" }).then(() =>
      navigate("/notes"),
    )
  }

  if (!note) return <div>Заметка не найдена</div>

  return (
    <div>
      <h1>{note.title}</h1>
      <p>{note.content}</p>
      <p>{note.createdAt.toLocaleDateString()}</p>
      <p>{note.hidden ? "Hidden" : "Visible"}</p>
      <p>{note.tags.join(", ")}</p>

      <button onClick={handleDelete}>Удалить</button>
      <Link to="/notes">Назад</Link>
    </div>
  )
}

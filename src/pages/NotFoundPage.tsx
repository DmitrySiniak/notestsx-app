import { Link } from "react-router"

export default function NotFoundPage() {
  return (
    <div>
      <h1>404</h1>
      <h2>Cтраница не найдена</h2>
      <Link to="/notes">Вернуться к заметкам</Link>
    </div>
  )
}

import { Link } from "react-router"

export default function HomePage() {
  return (
    <div>
      <h1>Notes</h1>
      <Link to="/login">Войти</Link>
      <Link to="/register">Зарегистрироваться</Link>
    </div>
  )
}

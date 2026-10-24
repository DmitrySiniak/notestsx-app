import { Link } from "react-router"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-3">
      <h1 className="text-5xl font-bold">Notes</h1>
      <p className="text-gray-500 mb-6">Заметки для всякого</p>

      <Link
        className="w-64 text-center bg-violet-600 text-white rounded-lg py-2 hover:bg-violet-700"
        to="/login"
      >
        Войти
      </Link>

      <Link
        className="w-64 text-center bg-white border rounded-lg py-2 hover:bg-gray-100"
        to="/register"
      >
        Зарегистрироваться
      </Link>
    </div>
  )
}

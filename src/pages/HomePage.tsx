import { Link, Navigate } from "react-router"
import { useAuthStore } from "../stores/auth.state"

export default function HomePage() {
  const user = useAuthStore((s) => s.user)

  if (user) {
    return <Navigate to="/notes"></Navigate>
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center gap-3">
      <h1 className="text-5xl font-bold">Notes</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-6">
        Заметки для всякого
      </p>

      <Link
        className="w-64 text-center bg-violet-600 text-white rounded-lg py-2 hover:bg-violet-700"
        to="/login"
      >
        Войти
      </Link>

      <Link
        className="w-64 text-center bg-white dark:bg-gray-800 border rounded-lg py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
        to="/register"
      >
        Зарегистрироваться
      </Link>
    </div>
  )
}

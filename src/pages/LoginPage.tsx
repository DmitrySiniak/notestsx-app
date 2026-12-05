import { Link, Navigate, useNavigate } from "react-router"
import { useAuthStore } from "@/entities/user"
import { LoginForm } from "@/features/auth"

export default function LoginPage() {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)

  if (user) {
    return <Navigate to="/notes" />
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 border rounded-lg p-8">
        <h1 className="text-2xl font-bold">Вход</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Войдите в свой аккаунт
        </p>

        <LoginForm onLoggedIn={() => navigate("/notes")} />

        <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 text-center">
          Нет аккаунта?{" "}
          <Link to="/register" className="text-violet-600 dark:text-violet-400">
            Зарегистрируйтесь
          </Link>
        </p>
      </div>
    </div>
  )
}

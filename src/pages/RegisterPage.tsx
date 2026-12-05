import { Link, Navigate, useNavigate } from "react-router"
import { useAuthStore } from "@/entities/user"
import { RegisterForm } from "@/features/auth"

export default function RegisterPage() {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)

  if (user) {
    return <Navigate to="/notes" />
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 border rounded-lg p-8">
        <h1 className="text-2xl font-bold">Регистрация</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Создайте свой аккаунт
        </p>

        <RegisterForm onRegistered={() => navigate("/notes")} />

        <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 text-center">
          Уже есть аккаунт?{" "}
          <Link to="/login" className="text-violet-600 dark:text-violet-400">
            Войти
          </Link>
        </p>
      </div>
    </div>
  )
}

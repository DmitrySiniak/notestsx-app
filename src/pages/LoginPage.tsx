import { useForm } from "react-hook-form"
import { Link, Navigate, useNavigate } from "react-router"
import { useMutation } from "@tanstack/react-query"
import { useAuthStore } from "../stores/auth.state"
import { login } from "../api"

type loginFormValues = {
  email: string
  password: string
}

export default function LoginPage() {
  const navigate = useNavigate()
  const saveUser = useAuthStore((s) => s.login)
  const user = useAuthStore((s) => s.user)

  const {
    register,
    handleSubmit,
    formState: { isValid },
  } = useForm<loginFormValues>({
    mode: "onBlur",
  })

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (loggedUser) => {
      saveUser(loggedUser)
      navigate("/notes")
    },
  })

  const handleLogin = (data: loginFormValues) => {
    loginMutation.mutate(data)
  }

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

        <form onSubmit={handleSubmit(handleLogin)} className="space-y-4">
          <input
            type="text"
            placeholder="Email"
            className="w-full border rounded-lg p-2"
            {...register("email", { required: true })}
          />
          <input
            type="password"
            placeholder="Пароль"
            className="w-full border rounded-lg p-2"
            {...register("password", { required: true })}
          />

          {loginMutation.isError && (
            <p className="text-sm text-red-500">
              {loginMutation.error.message}
            </p>
          )}

          <button
            type="submit"
            disabled={!isValid || loginMutation.isPending}
            className="w-full bg-violet-600 text-white rounded-lg py-2 hover:bg-violet-700 disabled:opacity-50"
          >
            {loginMutation.isPending ? "Входим..." : "Войти"}
          </button>
        </form>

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

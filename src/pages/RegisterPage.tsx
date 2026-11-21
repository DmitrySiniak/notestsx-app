import { useForm } from "react-hook-form"
import { Link, Navigate, useNavigate } from "react-router"
import { useMutation } from "@tanstack/react-query"
import { useAuthStore } from "../stores/auth.state"
import { emailExists, registerUser } from "../api"

type registerFormValues = {
  email: string
  password: string
  confirmPassword: string
}

export default function RegisterPage() {
  const navigate = useNavigate()
  const saveUser = useAuthStore((s) => s.login)
  const user = useAuthStore((s) => s.user)

  const {
    register,
    handleSubmit,
    getValues,
    formState: { isValid, errors },
  } = useForm<registerFormValues>({
    mode: "onBlur",
  })

  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: (newUser) => {
      saveUser(newUser)
      navigate("/notes")
    },
  })

  const checkEmailExists = async (email: string) => {
    const exists = await emailExists(email)
    return exists ? "Почта занята" : true
  }

  const checkPasswordsMatch = (confirmPassword: string) => {
    if (confirmPassword !== getValues("password")) {
      return "Пароли не совпадают"
    }
    return true
  }

  const handleRegister = (data: registerFormValues) => {
    registerMutation.mutate({ email: data.email, password: data.password })
  }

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

        <form onSubmit={handleSubmit(handleRegister)} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded-lg p-2"
            {...register("email", {
              required: true,
              validate: checkEmailExists,
            })}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}

          <input
            type="password"
            placeholder="Пароль (минимум 8 символов)"
            className="w-full border rounded-lg p-2"
            {...register("password", {
              required: true,
              minLength: {
                value: 8,
                message: "Пароль должен быть не короче 8 символов",
              },
              deps: ["confirmPassword"],
            })}
          />
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}

          <input
            type="password"
            placeholder="Повторите пароль"
            className="w-full border rounded-lg p-2"
            {...register("confirmPassword", {
              required: true,
              validate: checkPasswordsMatch,
            })}
          />
          {errors.confirmPassword && (
            <p className="text-sm text-red-500">
              {errors.confirmPassword.message}
            </p>
          )}

          {registerMutation.isError && (
            <p className="text-sm text-red-500">
              {registerMutation.error.message}
            </p>
          )}

          <button
            type="submit"
            disabled={!isValid || registerMutation.isPending}
            className="w-full bg-violet-600 text-white rounded-lg py-2 hover:bg-violet-700 disabled:opacity-50"
          >
            {registerMutation.isPending
              ? "Регистрируем..."
              : "Зарегистрироваться"}
          </button>
        </form>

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

import { useForm } from "react-hook-form"
import { useMutation } from "@tanstack/react-query"
import { login, useAuthStore } from "@/entities/user"

interface Props {
  onLoggedIn: () => void
}

type LoginFormValues = {
  email: string
  password: string
}

export default function LoginForm({ onLoggedIn }: Props) {
  const saveUser = useAuthStore((s) => s.login)

  const {
    register,
    handleSubmit,
    formState: { isValid },
  } = useForm<LoginFormValues>({
    mode: "onBlur",
  })

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (loggedUser) => {
      saveUser(loggedUser)
      onLoggedIn()
    },
  })

  const handleLogin = (data: LoginFormValues) => {
    loginMutation.mutate(data)
  }

  return (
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
        <p className="text-sm text-red-500">{loginMutation.error.message}</p>
      )}

      <button
        type="submit"
        disabled={!isValid || loginMutation.isPending}
        className="w-full bg-violet-600 text-white rounded-lg py-2 hover:bg-violet-700 disabled:opacity-50"
      >
        {loginMutation.isPending ? "Входим..." : "Войти"}
      </button>
    </form>
  )
}

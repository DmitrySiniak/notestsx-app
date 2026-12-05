import { useForm } from "react-hook-form"
import { useMutation } from "@tanstack/react-query"
import { emailExists, registerUser, useAuthStore } from "@/entities/user"

interface Props {
  onRegistered: () => void
}

type RegisterFormValues = {
  email: string
  password: string
  confirmPassword: string
}

export default function RegisterForm({ onRegistered }: Props) {
  const saveUser = useAuthStore((s) => s.login)

  const {
    register,
    handleSubmit,
    getValues,
    formState: { isValid, errors },
  } = useForm<RegisterFormValues>({
    mode: "onBlur",
  })

  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: (newUser) => {
      saveUser(newUser)
      onRegistered()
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

  const handleRegister = (data: RegisterFormValues) => {
    registerMutation.mutate({ email: data.email, password: data.password })
  }

  return (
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
        <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
      )}

      {registerMutation.isError && (
        <p className="text-sm text-red-500">{registerMutation.error.message}</p>
      )}

      <button
        type="submit"
        disabled={!isValid || registerMutation.isPending}
        className="w-full bg-violet-600 text-white rounded-lg py-2 hover:bg-violet-700 disabled:opacity-50"
      >
        {registerMutation.isPending ? "Регистрируем..." : "Зарегистрироваться"}
      </button>
    </form>
  )
}

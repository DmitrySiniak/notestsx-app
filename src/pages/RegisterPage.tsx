import { useForm } from "react-hook-form"
import { useNavigate, Link } from "react-router"
import { useAuthContext } from "../hooks/useAuthContext"

type registerFormValues = {
  email: string
  password: string
}

export default function RegisterPage() {
  const navigate = useNavigate()
  const { setUser } = useAuthContext()

  const {
    register,
    handleSubmit,
    formState: { isValid, errors },
  } = useForm<registerFormValues>({
    mode: "onBlur",
  })

  const checkEmailExists = (email: string) => {
    const params = new URLSearchParams()
    params.set("email", email)

    return fetch(`http://localhost:3000/users?${params.toString()}`)
      .then((res) => res.json())
      .then((users) => {
        return users.length > 0 ? "Почта занята" : true
      })
  }

  const handleRegister = (data: registerFormValues) => {
    const newUser = {
      email: data.email,
      password: data.password,
    }

    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((user) => {
        setUser(user)
        navigate("/notes")
      })
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="w-full max-w-md bg-white border rounded-lg p-8">
        <h1 className="text-2xl font-bold">Регистрация</h1>
        <p className="text-gray-500 mb-6">Создайте свой аккаунт</p>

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
            placeholder="Пароль"
            className="w-full border rounded-lg p-2"
            {...register("password", {
              required: true,
              minLength: {
                value: 8,
                message: "Пароль должен быть не менее 8 символов",
              },
            })}
          />

          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}

          <button
            type="submit"
            disabled={!isValid}
            className="w-full bg-violet-600 text-white rounded-lg py-2 hover:bg-violet-700 disabled:opacity-50"
          >
            Зарегистрироваться
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-4 text-center">
          Уже есть аккаунт?{" "}
          <Link to="/login" className="text-violet-600">
            Войти
          </Link>
        </p>
      </div>
    </div>
  )
}

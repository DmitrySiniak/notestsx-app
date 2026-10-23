import { useForm } from "react-hook-form"
import { useNavigate, Link } from "react-router"
import { useAuthContext } from "../hooks/useAuthContext"

type loginFormValues = {
  email: string
  password: string
}

export default function LoginPage() {
  const navigate = useNavigate()
  const { setUser } = useAuthContext()

  const {
    register,
    handleSubmit,
    formState: { isValid },
  } = useForm<loginFormValues>({
    mode: "onBlur",
  })

  const handleLogin = (data: loginFormValues) => {
    const params = new URLSearchParams()
    params.set("email", data.email)
    params.set("password", data.password)
    fetch(`http://localhost:3000/users?${params.toString()}`)
      .then((res) => res.json())
      .then(([user]) => {
        if (user) {
          setUser(user)
          navigate("/notes")
        }
      })
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="w-full max-w-md bg-white border rounded-lg p-8">
        <h1 className="text-2xl font-bold">Вход</h1>
        <p className="text-gray-500 mb-6">Войдите в свой аккаунт</p>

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
          <button
            type="submit"
            disabled={!isValid}
            className="w-full bg-violet-600 text-white rounded-lg py-2 hover:bg-violet-700 disabled:opacity-50"
          >
            Войти
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-4 text-center">
          Нет аккаунта?{" "}
          <Link to="/register" className="text-violet-600">
            Зарегистрируйтесь
          </Link>
        </p>
      </div>
    </div>
  )
}

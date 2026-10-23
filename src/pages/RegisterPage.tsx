import { useForm } from "react-hook-form"
import { useNavigate } from "react-router"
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
    <div>
      <div>Register Page</div>
      <form onSubmit={handleSubmit(handleRegister)}>
        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: true, validate: checkEmailExists })}
        />
        {errors.email && <p>{errors.email.message}</p>}

        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: true })}
        />

        <button type="submit" disabled={!isValid}>
          Register
        </button>
      </form>
    </div>
  )
}

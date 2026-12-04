import { get, send } from "@/shared/api"
import type { User } from "../model/types"

export const login = async ({
  email,
  password,
}: {
  email: string
  password: string
}) => {
  const params = new URLSearchParams({ email, password })
  const users = await get<User[]>(`/users?${params.toString()}`)
  if (users.length === 0) throw new Error("Неверный email или пароль")
  return users[0]
}

export const emailExists = async (email: string) => {
  const params = new URLSearchParams({ email })
  const users = await get<User[]>(`/users?${params.toString()}`)
  return users.length > 0
}

export const registerUser = ({
  email,
  password,
}: {
  email: string
  password: string
}) => send<User>("POST", "/users", { email, password })

import { expect, test } from "vitest"
import { useAuthStore } from "./auth.state"

test("saves user on login and clears on logout", () => {
  const user = { id: "1", email: "test@test.com", password: "test" }

  useAuthStore.getState().login(user)
  expect(useAuthStore.getState().user).toEqual(user)

  useAuthStore.getState().logout()
  expect(useAuthStore.getState().user).toBeNull()
})

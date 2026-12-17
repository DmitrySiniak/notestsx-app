import { afterEach, describe, expect, test, vi } from "vitest"
import { emailExists, login, registerUser } from "./userAPI"

const user = { id: "1", email: "test@test.com", password: "12345678" }

const stubFetch = (body: unknown) => {
  const fetchMock = vi
    .fn()
    .mockResolvedValue({ ok: true, json: async () => body })
  vi.stubGlobal("fetch", fetchMock)
  return fetchMock
}

afterEach(() => vi.unstubAllGlobals())

describe("login", () => {
  test("returns user with matching password", async () => {
    stubFetch([user])

    await expect(login(user)).resolves.toEqual(user)
  })

  test("throws on wrong password", async () => {
    stubFetch([user])

    await expect(login({ ...user, password: "wrong" })).rejects.toThrow(
      "Неверный email или пароль",
    )
  })
})

test.each([
  [[user], true],
  [[], false],
])("emailExists for %j is %s", async (users, expected) => {
  stubFetch(users)

  await expect(emailExists(user.email)).resolves.toBe(expected)
})

test("registerUser posts email and password", async () => {
  const fetchMock = stubFetch(user)

  await registerUser({ email: user.email, password: user.password })

  expect(fetchMock).toHaveBeenCalledWith(
    "http://localhost:3000/users",
    expect.objectContaining({ method: "POST" }),
  )
})

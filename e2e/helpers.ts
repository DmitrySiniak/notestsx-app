import { expect, type Page, type Route } from "@playwright/test"

export const API = "http://localhost:3000"

export interface User {
  id: string
  email: string
  password: string
}

export interface NoteDTO {
  id: string
  authorId: string
  title: string
  content: string
  createdAt: string
  hidden: boolean
  tags: string[]
}

export const alice: User = {
  id: "u1",
  email: "alice@mail.com",
  password: "password1",
}

const fulfill = (route: Route, body: unknown, status = 200) =>
  route.fulfill({
    status,
    contentType: "application/json",
    headers: { "access-control-allow-origin": "*" },
    body: JSON.stringify(body),
  })

/**
 * Replaces json-server with an in-memory backend so the browser tests are
 * deterministic and never touch db.json.
 */
export async function mockApi(
  page: Page,
  initial: { users?: User[]; notes?: NoteDTO[] } = {},
) {
  const db = {
    users: initial.users ?? [alice],
    notes: initial.notes ?? [],
  }
  let counter = 0

  await page.route(`${API}/**`, async (route) => {
    const request = route.request()
    const url = new URL(request.url())
    const method = request.method()
    const [, resource, id] = url.pathname.split("/")

    if (method === "OPTIONS") {
      return route.fulfill({
        status: 204,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-methods": "GET,POST,PATCH,DELETE",
          "access-control-allow-headers": "content-type",
        },
      })
    }

    if (resource === "users") {
      if (method === "POST") {
        const user = { id: `user-${++counter}`, ...request.postDataJSON() }
        db.users.push(user)
        return fulfill(route, user, 201)
      }
      const email = url.searchParams.get("email")
      return fulfill(
        route,
        db.users.filter((u) => !email || u.email === email),
      )
    }

    if (id) {
      const index = db.notes.findIndex((n) => n.id === id)
      if (index === -1) return fulfill(route, {}, 404)
      if (method === "PATCH") {
        db.notes[index] = { ...db.notes[index], ...request.postDataJSON() }
      }
      if (method === "DELETE") return fulfill(route, db.notes.splice(index, 1)[0])
      return fulfill(route, db.notes[index])
    }

    if (method === "POST") {
      const note = { id: `note-${++counter}`, ...request.postDataJSON() }
      db.notes.push(note)
      return fulfill(route, note, 201)
    }

    const sorted = db.notes
      .filter((n) => n.authorId === url.searchParams.get("authorId"))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    const perPage = Number(url.searchParams.get("_per_page") ?? 10)
    const pageNo = Number(url.searchParams.get("_page") ?? 1)
    const pages = Math.max(1, Math.ceil(sorted.length / perPage))
    return fulfill(route, {
      data: sorted.slice((pageNo - 1) * perPage, pageNo * perPage),
      first: 1,
      last: pages,
      prev: pageNo > 1 ? pageNo - 1 : null,
      next: pageNo < pages ? pageNo + 1 : null,
      items: sorted.length,
      pages,
    })
  })

  return db
}

export async function login(page: Page, user: User = alice) {
  await page.goto("/login")
  await page.getByPlaceholder("Email").fill(user.email)
  await page.getByPlaceholder("Пароль").fill(user.password)
  await page.getByRole("heading", { name: "Вход" }).click()
  await page.getByRole("button", { name: "Войти" }).click()
  await expect(page).toHaveURL(/\/notes$/)
}

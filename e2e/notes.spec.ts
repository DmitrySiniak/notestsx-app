import { test, expect } from "@playwright/test"
import { alice, login, mockApi, type NoteDTO } from "./helpers"

const note = (n: number, extra: Partial<NoteDTO> = {}): NoteDTO => ({
  id: `n${n}`,
  authorId: alice.id,
  title: `Note ${n}`,
  content: `content ${n}`,
  createdAt: `2026-01-0${n}T10:00:00.000Z`,
  hidden: false,
  tags: [],
  ...extra,
})

test("user can create, edit and delete a note", async ({ page }) => {
  const db = await mockApi(page)
  await login(page)

  await page.getByRole("link", { name: "Создать заметку" }).click()
  await page.getByPlaceholder("Add title").fill("Trip")
  await page.getByPlaceholder("Add content").fill("pack bags")
  await page.getByPlaceholder("Add tags").fill("travel, fun")
  await page.getByRole("heading", { name: "Создать заметку" }).click()
  await page.getByRole("button", { name: "Сохранить" }).click()

  await expect(page.getByRole("link", { name: "Trip" })).toBeVisible()
  await expect(page.getByText('Заметка "Trip" создана')).toBeVisible()
  expect(db.notes[0]).toMatchObject({ title: "Trip", tags: ["travel", "fun"] })

  await page.getByRole("link", { name: "Редактировать" }).click()
  await page.getByPlaceholder("Add title").fill("Trip 2")
  await page.getByRole("heading", { name: "Редактировать заметку" }).click()
  await page.getByRole("button", { name: "Сохранить" }).click()

  await expect(page.getByRole("heading", { name: "Trip 2" })).toBeVisible()

  page.once("dialog", (dialog) => dialog.accept())
  await page.getByRole("button", { name: "Удалить" }).click()

  await expect(page).toHaveURL(/\/notes$/)
  await expect(page.getByText("Заметок не найдено")).toBeVisible()
  expect(db.notes).toHaveLength(0)
})

test("invalid note cannot be saved", async ({ page }) => {
  await mockApi(page)
  await login(page)

  await page.goto("/notes/new")
  await page.getByPlaceholder("Add title").fill("   ")
  await page.getByPlaceholder("Add title").blur()

  await expect(page.getByText("Title is required")).toBeVisible()
  await expect(page.getByRole("button", { name: "Сохранить" })).toBeDisabled()
})

test("long lists are paginated with a load-more button", async ({ page }) => {
  await mockApi(page, { notes: [note(1), note(2), note(3)] })
  await login(page)

  await expect(page.getByRole("heading", { level: 2 })).toHaveText([
    "Note 3",
    "Note 2",
  ])

  await page.getByRole("button", { name: "Показать ещё" }).click()

  await expect(page.getByRole("link", { name: "Note 1" })).toBeVisible()
  await expect(
    page.getByRole("button", { name: "Показать ещё" }),
  ).toHaveCount(0)
})

test("favorite star persists after reload", async ({ page }) => {
  await mockApi(page, { notes: [note(1)] })
  await login(page)

  await page.getByRole("button", { name: "Добавить в избранное" }).click()
  await expect(
    page.getByText('Заметка "Note 1" добавлена в избранное'),
  ).toBeVisible()

  await page.reload()

  await expect(
    page.getByRole("button", { name: "Убрать из избранного" }),
  ).toBeVisible()
})

test("theme choice is kept between visits", async ({ page }) => {
  await mockApi(page)
  await page.goto("/")

  await page.getByRole("button", { name: "Переключить тему" }).click()
  await expect(page.locator("html")).toHaveClass(/dark/)

  await page.reload()

  await expect(page.locator("html")).toHaveClass(/dark/)
})

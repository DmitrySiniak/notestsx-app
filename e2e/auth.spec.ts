import { test, expect } from "@playwright/test"
import { alice, login, mockApi } from "./helpers"

test.beforeEach(async ({ page }) => {
  await mockApi(page)
})

test("existing user can log in and log out", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("link", { name: "Войти" }).click()
  await expect(page.getByRole("heading", { name: "Вход" })).toBeVisible()

  await login(page)

  await expect(page.getByText(`Signed as: ${alice.email}`)).toBeVisible()
  await expect(page.getByText("Заметок не найдено")).toBeVisible()

  await page.getByRole("button", { name: "Выйти из профиля" }).click()
  await expect(page).toHaveURL(/\/login$/)
})

test("wrong password shows an error", async ({ page }) => {
  await page.goto("/login")
  await page.getByPlaceholder("Email").fill(alice.email)
  await page.getByPlaceholder("Пароль").fill("nope")
  await page.getByRole("heading", { name: "Вход" }).click()
  await page.getByRole("button", { name: "Войти" }).click()

  await expect(page.getByText("Неверный email или пароль")).toBeVisible()
  await expect(page).toHaveURL(/\/login$/)
})

test("guest is redirected from notes to login", async ({ page }) => {
  await page.goto("/notes")

  await expect(page).toHaveURL(/\/login$/)
})

test("new user can register", async ({ page }) => {
  await page.goto("/register")
  await page.getByPlaceholder("Email").fill("carol@mail.com")
  await page.getByPlaceholder("Пароль (минимум 8 символов)").fill("longenough")
  await page.getByPlaceholder("Повторите пароль").fill("longenough")
  await page.getByRole("heading", { name: "Регистрация" }).click()

  await page.getByRole("button", { name: "Зарегистрироваться" }).click()

  await expect(page).toHaveURL(/\/notes$/)
  await expect(page.getByText("Signed as: carol@mail.com")).toBeVisible()
})

test("taken email cannot be registered", async ({ page }) => {
  await page.goto("/register")
  await page.getByPlaceholder("Email").fill(alice.email)
  await page.getByPlaceholder("Пароль (минимум 8 символов)").fill("longenough")
  await page.getByRole("heading", { name: "Регистрация" }).click()

  await expect(page.getByText("Почта занята")).toBeVisible()
})

test("unknown page shows 404", async ({ page }) => {
  await page.goto("/definitely-missing")

  await expect(page.getByText("Страница не найдена")).toBeVisible()
})

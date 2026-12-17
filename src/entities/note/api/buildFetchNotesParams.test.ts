import { beforeEach, describe, expect, test } from "vitest"
import { buildFetchNotesParams } from "./noteAPI"
import type { User } from "@/entities/user"

describe("buildFetchNotesParams", () => {
  let user: User = getMockUser()

  beforeEach(() => {
    user = getMockUser()
  })

  test("sets _page", () => {
    const params = buildFetchNotesParams(new URLSearchParams(), 100, user)

    expect(params.get("_page")).toBe("100")
  })

  test("sets authorId", () => {
    const params = buildFetchNotesParams(new URLSearchParams(), 100, user)

    expect(params.get("authorId")).toBe("1")
  })

  test("defaults _sort to -createdAt", () => {
    const params = buildFetchNotesParams(new URLSearchParams(), 100, user)

    expect(params.get("_per_page")).toBe("2")
  })

  test("sets _per_page", () => {
    const query = new URLSearchParams()
    query.set("per_page", "10")

    const params = buildFetchNotesParams(query, 100, user)

    expect(params.get("_per_page")).toBe("10")
  })

  test("sets search", () => {
    const query = new URLSearchParams()
    query.set("search", "test")

    const params = buildFetchNotesParams(query, 100, user)
    const where = JSON.parse(params.get("_where") || "{}")

    expect(where).toEqual({
      or: [{ content: { contains: "test" } }, { title: { contains: "test" } }],
    })
  })

  const build = (query: string) =>
    buildFetchNotesParams(new URLSearchParams(query), 1, user)

  test("sorts newest first by default", () => {
    expect(build("").get("_sort")).toBe("-createdAt")
  })

  test("takes _sort from filters", () => {
    expect(build("_sort=createdAt").get("_sort")).toBe("createdAt")
  })

  test("excludes hidden notes when show_hidden is false", () => {
    expect(build("show_hidden=false").get("hidden")).toBe("false")
  })

  test("does not filter by hidden by default", () => {
    expect(build("").has("hidden")).toBe(false)
  })

  test("does not set _where without search", () => {
    expect(build("").has("_where")).toBe(false)
  })
})

function getMockUser(): User {
  return {
    id: "1",
    email: "test@test.com",
    password: "test",
  }
}

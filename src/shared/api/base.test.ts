import { afterEach, describe, expect, test, vi } from "vitest"
import { get, send } from "./base"

const stubFetch = (response: object) => {
  const fetchMock = vi.fn().mockResolvedValue(response)
  vi.stubGlobal("fetch", fetchMock)
  return fetchMock
}

afterEach(() => vi.unstubAllGlobals())

describe("get", () => {
  test("returns parsed body", async () => {
    stubFetch({ ok: true, json: async () => [1, 2] })

    await expect(get("/notes")).resolves.toEqual([1, 2])
  })

  test("throws on error status", async () => {
    stubFetch({ ok: false, status: 500 })

    await expect(get("/notes")).rejects.toThrow("500")
  })
})

describe("send", () => {
  test("sends method and JSON body", async () => {
    const fetchMock = stubFetch({ ok: true, json: async () => ({}) })

    await send("POST", "/notes", { title: "A" })

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:3000/notes",
      expect.objectContaining({ method: "POST", body: '{"title":"A"}' }),
    )
  })

  test("throws on error status", async () => {
    stubFetch({ ok: false, status: 404 })

    await expect(send("DELETE", "/notes/1")).rejects.toThrow("404")
  })
})

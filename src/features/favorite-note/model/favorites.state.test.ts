import { beforeEach, expect, test } from "vitest"
import { useFavoritesStore } from "./favorites.state"

beforeEach(() => useFavoritesStore.setState({ noteIds: [] }))

test("adds note to favorites", () => {
  useFavoritesStore.getState().toggleFavorite("1")

  expect(useFavoritesStore.getState().noteIds).toEqual(["1"])
})

test("removes note on second toggle", () => {
  useFavoritesStore.getState().toggleFavorite("1")
  useFavoritesStore.getState().toggleFavorite("1")

  expect(useFavoritesStore.getState().noteIds).toEqual([])
})

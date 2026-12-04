import type { InfiniteData, QueryClient } from "@tanstack/react-query"
import type { NotesPage } from "../api/noteAPI"
import type { Note } from "./types"

export type NotesCache = InfiniteData<NotesPage>

export function savePreviousNotes(queryClient: QueryClient) {
  return queryClient.getQueriesData<NotesCache>({ queryKey: ["notes"] })
}

export function restorePreviousNotes(
  queryClient: QueryClient,
  previousNotes: ReturnType<typeof savePreviousNotes>,
) {
  previousNotes.forEach(([key, data]) => queryClient.setQueryData(key, data))
}

export function changeNotes(
  queryClient: QueryClient,
  fn: (notes: Note[]) => Note[],
) {
  queryClient.setQueriesData<NotesCache>(
    { queryKey: ["notes"] },
    (old) =>
      old && {
        ...old,
        pages: old.pages.map((page) => ({ ...page, data: fn(page.data) })),
      },
  )
}

export function findTitle(queryClient: QueryClient, id: string) {
  const lists = queryClient.getQueriesData<NotesCache>({ queryKey: ["notes"] })
  for (const [, data] of lists) {
    const note = data?.pages
      .flatMap((page) => page.data)
      .find((n) => n.id === id)
    if (note) return note.title
  }
  return queryClient.getQueryData<Note | null>(["note", id])?.title ?? ""
}

export function refreshNotes(queryClient: QueryClient) {
  queryClient.invalidateQueries({ queryKey: ["notes"] })
  queryClient.invalidateQueries({ queryKey: ["tags"] })
}

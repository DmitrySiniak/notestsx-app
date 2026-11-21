import {
  useMutation,
  useQueryClient,
  type InfiniteData,
  type QueryClient,
} from "@tanstack/react-query"
import { createNote, deleteNote, updateNote, type NotesPage } from "../api"
import { useToastStore } from "../stores/toast.state"
import type { Note } from "../types"

type NotesCache = InfiniteData<NotesPage>

function notify(message: string) {
  useToastStore.getState().showToast(message)
}

function savePreviousNotes(queryClient: QueryClient) {
  return queryClient.getQueriesData<NotesCache>({ queryKey: ["notes"] })
}

function restorePreviousNotes(
  queryClient: QueryClient,
  previousNotes: ReturnType<typeof savePreviousNotes>,
) {
  previousNotes.forEach(([key, data]) => queryClient.setQueryData(key, data))
}

function changeNotes(queryClient: QueryClient, fn: (notes: Note[]) => Note[]) {
  queryClient.setQueriesData<NotesCache>(
    { queryKey: ["notes"] },
    (old) =>
      old && {
        ...old,
        pages: old.pages.map((page) => ({ ...page, data: fn(page.data) })),
      },
  )
}

function findTitle(queryClient: QueryClient, id: string) {
  const lists = queryClient.getQueriesData<NotesCache>({ queryKey: ["notes"] })
  for (const [, data] of lists) {
    const note = data?.pages
      .flatMap((page) => page.data)
      .find((n) => n.id === id)
    if (note) return note.title
  }
  return queryClient.getQueryData<Note | null>(["note", id])?.title ?? ""
}

function refreshNotes(queryClient: QueryClient) {
  queryClient.invalidateQueries({ queryKey: ["notes"] })
  queryClient.invalidateQueries({ queryKey: ["tags"] })
}

export function useCreateNote() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createNote,
    onMutate: async (note: Omit<Note, "id">) => {
      await queryClient.cancelQueries({ queryKey: ["notes"] })
      const previousNotes = savePreviousNotes(queryClient)

      const tempNote: Note = { ...note, id: `temp-${Date.now()}` }

      queryClient.setQueriesData<NotesCache>(
        { queryKey: ["notes"] },
        (old) =>
          old && {
            ...old,
            pages: old.pages.map((page, index) =>
              index === 0 ? { ...page, data: [tempNote, ...page.data] } : page,
            ),
          },
      )
      return { previousNotes }
    },
    onSuccess: (_data, note) => {
      notify(`Заметка "${note.title}" создана`)
    },
    onError: (_error, _note, context) => {
      if (context) restorePreviousNotes(queryClient, context.previousNotes)
    },
    onSettled: () => refreshNotes(queryClient),
  })
}

export function useUpdateNote() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateNote,
    onMutate: async ({ id, note }) => {
      await queryClient.cancelQueries({ queryKey: ["notes"] })
      await queryClient.cancelQueries({ queryKey: ["note", id] })

      const previousNotes = savePreviousNotes(queryClient)
      const previousNote = queryClient.getQueryData<Note | null>(["note", id])

      changeNotes(queryClient, (notes) =>
        notes.map((n) => (n.id === id ? { ...n, ...note } : n)),
      )
      queryClient.setQueryData<Note | null>(
        ["note", id],
        (old) => old && { ...old, ...note },
      )
      return { previousNotes, previousNote }
    },
    onSuccess: (_data, { note }) => {
      notify(`Заметка "${note.title}" обновлена`)
    },
    onError: (_error, { id }, context) => {
      if (!context) return
      restorePreviousNotes(queryClient, context.previousNotes)
      queryClient.setQueryData(["note", id], context.previousNote)
    },
    onSettled: (_data, _error, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["note", id] })
      refreshNotes(queryClient)
    },
  })
}

export function useDeleteNote() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteNote,
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: ["notes"] })
      const previousNotes = savePreviousNotes(queryClient)
      const title = findTitle(queryClient, id)

      changeNotes(queryClient, (notes) => notes.filter((n) => n.id !== id))
      return { previousNotes, title }
    },
    onSuccess: (_data, id, context) => {
      queryClient.removeQueries({ queryKey: ["note", id] })
      if (context) notify(`Заметка "${context.title}" удалена`)
    },
    onError: (_error, _id, context) => {
      if (context) restorePreviousNotes(queryClient, context.previousNotes)
    },
    onSettled: () => refreshNotes(queryClient),
  })
}

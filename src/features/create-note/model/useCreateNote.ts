import { useMutation, useQueryClient } from "@tanstack/react-query"
import {
  createNote,
  refreshNotes,
  restorePreviousNotes,
  savePreviousNotes,
  type Note,
  type NotesCache,
} from "@/entities/note"
import { useToastStore } from "@/shared/lib"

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
      useToastStore.getState().showToast(`Заметка "${note.title}" создана`)
    },
    onError: (_error, _note, context) => {
      if (context) restorePreviousNotes(queryClient, context.previousNotes)
    },
    onSettled: () => refreshNotes(queryClient),
  })
}

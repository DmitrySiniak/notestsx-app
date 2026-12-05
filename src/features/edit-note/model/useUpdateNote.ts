import { useMutation, useQueryClient } from "@tanstack/react-query"
import {
  changeNotes,
  refreshNotes,
  restorePreviousNotes,
  savePreviousNotes,
  updateNote,
  type Note,
} from "@/entities/note"
import { useToastStore } from "@/shared/lib"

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
      useToastStore.getState().showToast(`Заметка "${note.title}" обновлена`)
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

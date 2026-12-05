import { useMutation, useQueryClient } from "@tanstack/react-query"
import {
  changeNotes,
  deleteNote,
  findTitle,
  refreshNotes,
  restorePreviousNotes,
  savePreviousNotes,
} from "@/entities/note"
import { useToastStore } from "@/shared/lib"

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
      if (context) {
        useToastStore.getState().showToast(`Заметка "${context.title}" удалена`)
      }
    },
    onError: (_error, _id, context) => {
      if (context) restorePreviousNotes(queryClient, context.previousNotes)
    },
    onSettled: () => refreshNotes(queryClient),
  })
}

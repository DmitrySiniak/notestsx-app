import { useInfiniteQuery } from "@tanstack/react-query"
import type { NoteFilters } from "../types"
import { fetchNotes, getFilterParams } from "../api"
import NoteCard from "./NoteCard"
import { memo } from "react"

interface Props {
  filters: NoteFilters
  onDelete: (id: string) => void
}
function NoteList({ filters, onDelete }: Props) {
  const filtersKey = getFilterParams(filters).toString()

  const {
    isLoading,
    error,
    data: notes,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["notes", filtersKey],
    queryFn: ({ signal, pageParam }) =>
      fetchNotes({ signal, filters, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.next,
  })

  if (isLoading) {
    return (
      <div className="flex justify-center mt-10">
        <div className="size-10 animate-spin rounded-full border-4 border-gray-200 border-t-violet-600" />
      </div>
    )
  }

  if (error) {
    return (
      <p className="text-gray-500 dark:text-gray-400 mt-10">
        Ошибка: {error.message}
      </p>
    )
  }

  return (
    <>
      {notes!.pages.some((page) => page.data.length > 0) ? (
        <div className="space-y-4 mt-6">
          {notes!.pages.flatMap((page) =>
            page.data.map((note) => (
              <NoteCard key={note.id} note={note} onDelete={onDelete} />
            )),
          )}
        </div>
      ) : (
        <p className="text-center text-gray-500 dark:text-gray-400 mt-10">
          Заметок не найдено
        </p>
      )}

      {hasNextPage && (
        <div className="flex justify-center mt-6">
          <button
            className="bg-violet-600 text-white rounded-lg px-4 py-2 text-sm hover:bg-violet-700 disabled:opacity-50"
            disabled={isFetchingNextPage}
            onClick={() => fetchNextPage()}
          >
            {isFetchingNextPage ? "Загрузка..." : "Показать ещё"}
          </button>
        </div>
      )}
    </>
  )
}

export default memo(NoteList)

import { Link } from "react-router"
import { useInfiniteQuery } from "@tanstack/react-query"
import { NoteCard, fetchNotes, type NoteFilters } from "@/entities/note"
import { useAuthStore } from "@/entities/user"
import { FavoriteButton } from "@/features/favorite-note"
import { DeleteNoteButton } from "@/features/delete-note"
import { Spinner } from "@/shared/ui"

interface Props {
  filters: NoteFilters
}

export default function NoteList({ filters }: Props) {
  const user = useAuthStore((s) => s.user)

  const {
    isLoading,
    error,
    data: notes,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["notes", user!.id, filters.toString()],
    queryFn: ({ signal, pageParam }) =>
      fetchNotes({ signal, filters, authorId: user!.id, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.next,
  })

  if (isLoading) {
    return <Spinner />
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
              <NoteCard
                key={note.id}
                note={note}
                headerButton={<FavoriteButton note={note} />}
                footerButtons={
                  <>
                    <Link
                      to={`/notes/${note.id}/edit`}
                      className="text-violet-600 dark:text-violet-400"
                    >
                      Редактировать
                    </Link>
                    <DeleteNoteButton note={note} />
                  </>
                }
              />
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

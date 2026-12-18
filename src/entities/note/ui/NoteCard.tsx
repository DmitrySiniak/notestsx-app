import type { ReactNode } from "react"
import { Link } from "react-router"
import type { Note } from "../model/types"
import { SHOW_FAVORITE_BUTTON } from "../model/config"

interface Props {
  note: Note
  headerButton: ReactNode
  footerButtons: ReactNode
}

export default function NoteCard({ note, headerButton, footerButtons }: Props) {
  return (
    <div className="bg-white dark:bg-gray-800 border rounded-lg p-5">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold">
          <Link to={`/notes/${note.id}`}>{note.title}</Link>
        </h2>
        {SHOW_FAVORITE_BUTTON && headerButton}
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        {note.createdAt.toLocaleDateString()}
      </p>

      <p className="mt-2">{note.content}</p>

      <p className="text-sm text-violet-600 dark:text-violet-400 mt-2">
        {note.tags.join(", ")}
      </p>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        {note.hidden ? "Hidden" : "Visible"}
      </p>

      {footerButtons && (
        <div className="flex justify-end gap-4 text-sm mt-3">
          {footerButtons}
        </div>
      )}
    </div>
  )
}

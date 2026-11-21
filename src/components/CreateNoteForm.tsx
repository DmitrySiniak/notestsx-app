import type { Note } from "../types"
import { useForm, type SubmitHandler } from "react-hook-form"
import { useNavigate } from "react-router"
import { useAuthStore } from "../stores/auth.state"

interface Props {
  onSubmit: (note: Omit<Note, "id">) => void
  editingNote?: Note
}

type CreateNoteFormValues = {
  title: string
  content: string
  hidden: boolean
  tags: string
}

export default function CreateNoteForm({ onSubmit, editingNote }: Props) {
  const user = useAuthStore((s) => s.user)
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<CreateNoteFormValues>({
    mode: "onBlur",
    defaultValues: {
      title: editingNote?.title || "",
      content: editingNote?.content || "",
      hidden: editingNote?.hidden || false,
      tags: editingNote?.tags.join(",") || "",
    },
  })

  const handleFormSubmit: SubmitHandler<CreateNoteFormValues> = (data) => {
    onSubmit({
      authorId: user!.id,
      title: data.title.trim(),
      content: data.content.trim(),
      createdAt: editingNote?.createdAt ?? new Date(),
      hidden: data.hidden,
      tags: data.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => !!tag),
    })
    reset()
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div>
        <input
          type="text"
          placeholder="Add title"
          className="w-full border rounded-lg p-2 bg-white dark:bg-gray-800"
          {...register("title", {
            validate: (value) => {
              return value.trim().length > 0 ? true : "Title is required"
            },
          })}
        />
        {errors.title && (
          <p className="text-sm text-red-500">{errors.title.message}</p>
        )}
      </div>

      <textarea
        rows={6}
        placeholder="Add content"
        className="w-full border rounded-lg p-2 bg-white dark:bg-gray-800"
        {...register("content")}
      />

      <div>
        <input
          type="text"
          placeholder="Add tags"
          className="w-full border rounded-lg p-2 bg-white dark:bg-gray-800"
          {...register("tags", {
            validate: (value) => {
              const tags = value
                .split(",")
                .map((tag) => tag.trim())
                .filter((tag) => !!tag)
              return tags.length > 5 ? "You can only add up to 5 tags" : true
            },
          })}
        />
        {errors.tags && (
          <p className="text-sm text-red-500">{errors.tags.message}</p>
        )}
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" {...register("hidden")} />
        Hidden
      </label>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => navigate("/notes")}
          className="flex-1 bg-white dark:bg-gray-800 border rounded-lg py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          Отмена
        </button>
        <button
          type="submit"
          disabled={!isValid}
          className="flex-1 bg-violet-600 text-white rounded-lg py-2 hover:bg-violet-700 disabled:opacity-50"
        >
          Сохранить
        </button>
      </div>
    </form>
  )
}

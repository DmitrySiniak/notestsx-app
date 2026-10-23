import type { Note } from "../types"
import { useForm, type SubmitHandler } from "react-hook-form"
import styles from "./CreateNoteForm.module.css"
import { useAuthContext } from "../hooks/useAuthContext"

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
  const { user } = useAuthContext()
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
      createdAt: new Date(),
      hidden: data.hidden,
      tags: data.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => !!tag),
    })
    reset()
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(handleFormSubmit)}>
      <div className={styles.field}>
        <input
          className={styles.input}
          type="text"
          placeholder="Add title"
          {...register("title", {
            validate: (value) => {
              return value.trim().length > 0 ? true : "Title is required"
            },
          })}
        />

        {errors.title && <p className={styles.error}>{errors.title.message}</p>}
      </div>

      <textarea
        className={styles.input}
        placeholder="Add content"
        {...register("content")}
      />

      <div className={styles.field}>
        <input
          className={styles.input}
          type="text"
          placeholder="Add tags"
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

        {errors.tags && <p className={styles.error}>{errors.tags.message}</p>}
      </div>

      <label className={styles.checkboxLabel}>
        <input
          className={styles.checkbox}
          type="checkbox"
          {...register("hidden")}
        />
        Hidden
      </label>

      <button disabled={!isValid} className={styles.button} type="submit">
        Add note
      </button>
    </form>
  )
}

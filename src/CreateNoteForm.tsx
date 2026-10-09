import { useState } from "react"
import type { Note } from "./types"
import { useForm, type SubmitHandler } from "react-hook-form"
import styles from "./CreateNoteForm.module.css"

interface Props {
  onSubmit: (note: Omit<Note, "id">) => void
}

type CreateNoteFormValues = {
  title: string
  content: string
  hidden: boolean
  tags: string
}

export default function CreateNoteForm({ onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<CreateNoteFormValues>({
    mode: "onBlur",
  })

  //const [title, setTitle] = useState("")
  //const [content, setContent] = useState("")
  //const [isHidden, setHidden] = useState(false)
  //const [tags, setTags] = useState("")
  //const [errorTitle, setTitleError] = useState("")
  //const [tagsError, setTagsError] = useState("")

  // function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  //   e.preventDefault()

  //   let hasError = false

  //   // if (!title.trim()) {
  //   //   setTitleError("Title is required")
  //   //   hasError = true
  //   // }

  //   const currentTags = tags
  //     .split(",")
  //     .map((tag) => tag.trim())
  //     .filter((tag) => !!tag)

  //   if (currentTags.length > 5) {
  //     setTagsError("You can only add up to 5 tags")
  //     hasError = true
  //   }

  //   if (hasError) return

  //   const note: Note = {
  //     id: Date.now().toString(),
  //     title: title.trim(),
  //     content: content,
  //     createdAt: new Date(),
  //     hidden: isHidden,
  //     tags: currentTags,
  //   }

  //   onSubmit(note)

  //   setTitle("")
  //   setContent("")
  //   setHidden(false)
  //   setTitleError("")
  //   setTags("")
  //   setTagsError("")
  // }

  const handleFormSubmit: SubmitHandler<CreateNoteFormValues> = (data) => {
    onSubmit({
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
        // value={content}
        // onChange={(e) => setContent(e.target.value)}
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
          // value={tags}
          // onChange={(e) => {
          //   setTags(e.target.value)
          //   setTagsError("")
          // }}
        />

        {errors.tags && <p className={styles.error}>{errors.tags.message}</p>}
      </div>

      <label className={styles.checkboxLabel}>
        <input
          className={styles.checkbox}
          type="checkbox"
          {...register("hidden")}
          // checked={isHidden}
          // onChange={(e) => setHidden(e.target.checked)}
        />
        Hidden
      </label>

      <button className={styles.button} type="submit" disabled={!isValid}>
        Add note
      </button>
    </form>
  )
}

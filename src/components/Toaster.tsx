import { useToastStore } from "../stores/toast.state"

export default function Toaster() {
  const toasts = useToastStore((s) => s.toasts)

  return (
    <div className="fixed top-16 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="max-w-xs rounded-lg bg-gray-900 px-4 py-3 text-sm text-white shadow-lg dark:bg-gray-100 dark:text-gray-900"
        >
          {toast.message}
        </div>
      ))}
    </div>
  )
}

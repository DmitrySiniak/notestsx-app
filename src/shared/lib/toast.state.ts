import { create } from "zustand"

interface Toast {
  id: number
  message: string
}

interface ToastState {
  toasts: Toast[]
  showToast: (message: string) => void
  removeToast: (id: number) => void
}

export const useToastStore = create<ToastState>()((set, get) => ({
  toasts: [],
  showToast: (message) => {
    const id = Date.now() + Math.random()
    set((state) => ({ toasts: [...state.toasts, { id, message }] }))
    setTimeout(() => get().removeToast(id), 3000)
  },
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    })),
}))

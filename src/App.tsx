import { useEffect } from "react"
import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"
import { LoginPage } from "@/pages/login"
import { RegisterPage } from "@/pages/register"
import { NotesPage } from "@/pages/notes"
import Layout from "./pages/Layout"
import { CreateNotePage } from "@/pages/note-create"
import { NoteViewPage } from "@/pages/note-view"
import { EditNotePage } from "@/pages/note-edit"
import { NotFoundPage } from "@/pages/not-found"
import { HomePage } from "@/pages/home"
import { ThemeToggle, useThemeStore } from "@/features/theme-toggle"
import { Toaster } from "@/shared/ui"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"

const queryClient = new QueryClient()

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },

  {
    path: "/login",
    element: <LoginPage />,
  },

  {
    path: "/register",
    element: <RegisterPage />,
  },

  {
    element: <Layout />,
    children: [
      {
        path: "/notes",
        element: <NotesPage />,
      },
      {
        path: "/notes/new",
        element: <CreateNotePage />,
      },
      {
        path: "/notes/:id",
        element: <NoteViewPage />,
      },
      {
        path: "/notes/:id/edit",
        element: <EditNotePage />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
])

export default function App() {
  const theme = useThemeStore((s) => s.theme)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [theme])

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ThemeToggle />
      <Toaster />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

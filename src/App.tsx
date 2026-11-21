import { useEffect } from "react"
import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import NotesPage from "./pages/NotesPage"
import Layout from "./pages/Layout"
import CreateNotePage from "./pages/CreateNotePage"
import NoteViewPage from "./pages/NoteViewPage"
import EditNotePage from "./pages/EditPage"
import NotFoundPage from "./pages/NotFoundPage"
import HomePage from "./pages/HomePage"
import ThemeToggle from "./components/ThemeToggle"
import Toaster from "./components/Toaster"
import { useThemeStore } from "./stores/theme.state"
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

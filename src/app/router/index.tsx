import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"
import { HomePage } from "@/pages/home"
import { LoginPage } from "@/pages/login"
import { RegisterPage } from "@/pages/register"
import { NotesPage } from "@/pages/notes"
import { CreateNotePage } from "@/pages/note-create"
import { NoteViewPage } from "@/pages/note-view"
import { EditNotePage } from "@/pages/note-edit"
import { NotFoundPage } from "@/pages/not-found"
import ProtectedLayout from "./Layout"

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
    element: <ProtectedLayout />,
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

export default function AppRouter() {
  return <RouterProvider router={router} />
}

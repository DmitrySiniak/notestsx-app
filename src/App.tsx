import { createBrowserRouter, Link } from "react-router"
import { RouterProvider } from "react-router/dom"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import NotesPage from "./pages/NotesPage"
import { AuthProvider } from "./hooks/useAuthContext"
import Layout from "./pages/Layout"

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div>
        <div>Home Page</div>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>
    ),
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
    ],
  },
])

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

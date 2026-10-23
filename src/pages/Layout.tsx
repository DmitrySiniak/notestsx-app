import { useAuthContext } from "../hooks/useAuthContext"
import { Navigate, Outlet } from "react-router"

export default function Layout() {
  const { user } = useAuthContext()

  if (!user) {
    return <Navigate to="/login" />
  }

  return (
    <div>
      <Outlet />
    </div>
  )
}

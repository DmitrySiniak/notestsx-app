import { useAuthContext } from "../hooks/useAuthContext"
import { Link, Navigate, Outlet } from "react-router"

export default function Layout() {
  const { user, setUser } = useAuthContext()

  if (!user) {
    return <Navigate to="/login" />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-lg font-bold">Notes</span>
          <div className="flex gap-4 text-sm text-violet-600">
            <span className="text-xs text-gray-500">
              Signed as: {user.email}
            </span>
            <Link to="/notes">На главную</Link>
            <button onClick={() => setUser(null)}>Выйти из профиля</button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}

import { Navigate, Outlet } from "react-router"
import { useAuthStore } from "@/entities/user"
import { Header } from "@/widgets/header"

export default function ProtectedLayout() {
  const user = useAuthStore((s) => s.user)

  if (!user) {
    return <Navigate to="/login" />
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />

      <main className="max-w-3xl mx-auto px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}

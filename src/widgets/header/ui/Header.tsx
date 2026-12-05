import { Link } from "react-router"
import { useAuthStore } from "@/entities/user"

export default function Header() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)

  if (!user) {
    return null
  }

  return (
    <header className="bg-white dark:bg-gray-800 border-b">
      <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/notes" className="text-lg font-bold">
          Notes
        </Link>
        <div className="flex gap-4 text-sm text-violet-600 dark:text-violet-400">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Signed as: {user.email}
          </span>
          <Link to="/notes">На главную</Link>
          <button onClick={() => logout()}>Выйти из профиля</button>
        </div>
      </div>
    </header>
  )
}

import { Link } from "react-router"

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center gap-2">
      <h1 className="text-6xl font-bold">404</h1>
      <h2 className="text-xl">Страница не найдена</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-4">
        К сожалению, такой страницы не существует.
      </p>
      <Link
        to="/notes"
        className="bg-violet-600 text-white rounded-lg px-4 py-2 hover:bg-violet-700"
      >
        Вернуться к заметкам
      </Link>
    </div>
  )
}

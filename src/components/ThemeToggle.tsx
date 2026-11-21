import { useThemeStore } from "../stores/theme.state"

export default function ThemeToggle() {
  const theme = useThemeStore((s) => s.theme)
  const toggleTheme = useThemeStore((s) => s.toggleTheme)

  return (
    <button
      type="button"
      aria-label="Переключить тему"
      onClick={toggleTheme}
      className="fixed top-4 right-4 z-40 flex size-10 cursor-pointer items-center justify-center rounded-full border bg-white text-lg shadow hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700"
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  )
}

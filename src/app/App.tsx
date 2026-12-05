import { useEffect } from "react"
import { ThemeToggle, useThemeStore } from "@/features/theme-toggle"
import { Toaster } from "@/shared/ui"
import QueryProvider from "./providers/QueryProvider"
import AppRouter from "./router"

export default function App() {
  const theme = useThemeStore((s) => s.theme)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [theme])

  return (
    <QueryProvider>
      <AppRouter />
      <ThemeToggle />
      <Toaster />
    </QueryProvider>
  )
}

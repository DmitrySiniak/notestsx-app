import react from "@vitejs/plugin-react"
import { configDefaults, defineConfig } from "vitest/config"
import tailwindcss from "@tailwindcss/vite"
import { fileURLToPath } from "url"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    exclude: [...configDefaults.exclude, "e2e/**"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: [
        "src/**/*.test.{ts,tsx}",
        "src/test-utils/**",
        "src/**/index.ts",
        "src/main.tsx",
      ],

      reporter: ["text", "html", "lcov", "json-summary"],
      thresholds: {
        statements: 80,
        lines: 80,
      },
    },
    setupFiles: "./src/setup-test.ts",
    env: { VITE_API_URL: "http://localhost:3000" },
  },
})

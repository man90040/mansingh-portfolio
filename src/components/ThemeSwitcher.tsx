import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<"dark" | "light">(
    () =>
      localStorage.getItem("portfolio-theme") === "light"
        ? "light"
        : "dark"
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem("portfolio-theme", theme)
  }, [theme])

  return (
    <button
      onClick={() =>
        setTheme(theme === "dark" ? "light" : "dark")
      }
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className="rounded-xl border p-3 transition-all hover:scale-105"
      style={{
        borderColor: "var(--border)",
        color: "var(--accent)",
      }}
    >
      {theme === "dark" ? (
        <Sun size={18} />
      ) : (
        <Moon size={18} />
      )}
    </button>
  )
}
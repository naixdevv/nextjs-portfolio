"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "@/components/ui/ThemeProvider"

export default function ThemeToggle() {
  const { toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface-elevated text-fg hover:border-primary/50 hover:text-primary transition-colors"
    >
      <Sun className="w-4 h-4 hidden dark:block" />
      <Moon className="w-4 h-4 block dark:hidden" />
    </button>
  )
}

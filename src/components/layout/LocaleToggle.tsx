"use client"

import { Languages } from "lucide-react"
import { useLocale } from "@/components/ui/LocaleProvider"

export default function LocaleToggle() {
  const { locale, toggleLocale } = useLocale()

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label="Switch language"
      className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-border bg-surface-elevated text-fg hover:border-primary/50 hover:text-primary font-mono text-xs font-semibold transition-colors"
    >
      <Languages className="w-3.5 h-3.5 text-primary" />
      <span className="uppercase">{locale}</span>
    </button>
  )
}

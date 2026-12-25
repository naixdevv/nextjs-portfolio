"use client"

import { ArrowUp, Code2 } from "lucide-react"
import { useLocale } from "@/components/ui/LocaleProvider"
import { PROFILE } from "@/data/portfolio"

export default function Footer() {
  const { t } = useLocale()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-surface py-8 px-6">
      <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-primary" />
          <span>
            © {year} <span className="font-medium text-fg">{PROFILE.name}</span>. {t.footer.builtWith}
          </span>
        </div>
        <a
          href="#home"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-primary transition-colors"
        >
          <span>{t.footer.backToTop}</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  )
}

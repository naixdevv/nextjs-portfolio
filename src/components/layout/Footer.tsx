"use client"

import { Code2 } from "lucide-react"
import SocialLinks from "@/components/ui/SocialLinks"
import { useLocale } from "@/components/ui/LocaleProvider"
import { PROFILE } from "@/data/portfolio"

export default function Footer() {
  const { locale, t } = useLocale()
  const currentYear = new Date().getFullYear()
  const displayYear = locale === "th" ? currentYear + 543 : currentYear

  return (
    <footer className="border-t border-border bg-surface py-8 px-6">
      <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted text-center">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-primary shrink-0" />
          <span>
            © {displayYear} <span className="font-medium text-fg">{PROFILE.name}</span>. {t.footer.builtWith}
          </span>
        </div>
        <SocialLinks />
      </div>
    </footer>
  )
}

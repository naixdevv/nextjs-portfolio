"use client"

import { useEffect, useState } from "react"
import { Menu, Terminal, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { NAV_ITEMS, PROFILE } from "@/data/portfolio"
import { useLocale } from "@/components/ui/LocaleProvider"
import LocaleToggle from "@/components/layout/LocaleToggle"
import ThemeToggle from "@/components/layout/ThemeToggle"

export default function Header() {
  const { t } = useLocale()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string>("home")

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)")
    const handleResize = () => {
      if (mediaQuery.matches) setIsOpen(false)
    }
    mediaQuery.addEventListener("change", handleResize)
    return () => mediaQuery.removeEventListener("change", handleResize)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      if (nearBottom) {
        setActiveSection(NAV_ITEMS[NAV_ITEMS.length - 1].id)
        return
      }

      let current = NAV_ITEMS[0].id
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= 140) {
          current = item.id
        }
      }
      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <div
        className={`mx-auto max-w-5xl flex items-center justify-between rounded-full px-4 py-2 transition-all duration-300 pointer-events-auto border ${
          scrolled
            ? "bg-surface/85 backdrop-blur-md border-border shadow-lg shadow-black/5 dark:shadow-black/30"
            : "bg-surface/65 backdrop-blur-sm border-border/70"
        }`}
      >
        <a
          href="#home"
          className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-fg hover:text-primary transition-colors"
        >
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary-soft text-primary">
            <Terminal className="w-3.5 h-3.5" />
          </span>
          <span>{PROFILE.shortName.toLowerCase()}.dev</span>
        </a>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "page" : undefined}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary-soft text-primary"
                    : "text-muted hover:text-fg hover:bg-surface-elevated"
                }`}
              >
                {t.nav[item.id] ?? item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LocaleToggle />
          <ThemeToggle />
          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={() => setIsOpen(true)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface-elevated text-fg hover:border-primary/50 transition-colors"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 pointer-events-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.aside
              className="fixed top-0 right-0 w-72 h-full bg-surface border-l border-border z-50 p-6 flex flex-col gap-6 pointer-events-auto shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-semibold text-primary">
                  &lt;Menu /&gt;
                </span>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface-elevated text-fg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <nav className="flex flex-col gap-1" aria-label="Mobile">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setIsOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-primary-soft text-primary"
                          : "text-muted hover:text-fg hover:bg-surface-elevated"
                      }`}
                    >
                      <span className="font-mono text-xs text-primary">
                        0{idx + 1}.
                      </span>
                      <span>{t.nav[item.id] ?? item.label}</span>
                    </a>
                  )
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}

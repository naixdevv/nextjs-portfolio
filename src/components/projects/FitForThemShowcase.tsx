"use client"

import Image from "next/image"
import Link from "next/link"
import { Activity, ArrowLeft, Database, Flame } from "lucide-react"
import { motion } from "motion/react"
import LocaleToggle from "@/components/layout/LocaleToggle"
import ThemeToggle from "@/components/layout/ThemeToggle"
import { useLocale } from "@/components/ui/LocaleProvider"
import type { ProjectWalkthrough } from "@/data/projectWalkthroughs"

export default function FitForThemShowcase({ project }: { project: ProjectWalkthrough }) {
  const { locale } = useLocale()

  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="sticky top-0 z-40 border-b border-border bg-surface/85 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{locale === "th" ? "กลับหน้า Portfolio" : "Back to Portfolio"}</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft border border-primary/20 font-mono text-xs text-primary">
              <Activity className="w-3.5 h-3.5" />
              <span>{project.name}</span>
            </span>
            <LocaleToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-12">
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-border bg-surface p-6 sm:p-10 space-y-8 shadow-xs bg-grid-pattern"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <Image
              src="/portfolio/fit-for-them/cover.png"
              width={96}
              height={96}
              alt="FitForThem Logo"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border border-border bg-surface-elevated object-cover shadow-md"
            />
            <div className="flex-1 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-soft border border-primary/20 font-mono text-xs text-primary font-medium">
                <span>Flutter · SQLite · Offline-First</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-fg">
                {project.name}
              </h1>
              <p className="text-base sm:text-lg text-primary font-medium">
                {project.subtitle[locale]}
              </p>
              <p className="max-w-3xl text-sm sm:text-base text-muted leading-relaxed">
                {project.summary[locale]}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border">
            <div className="rounded-2xl bg-surface-elevated border border-border p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-soft border border-primary/20 text-primary flex items-center justify-center">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-xs text-muted uppercase">Energy Engine</p>
                <p className="text-sm font-semibold text-fg">BMR · TDEE · Macro Split</p>
              </div>
            </div>
            <div className="rounded-2xl bg-surface-elevated border border-border p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-soft border border-primary/20 text-primary flex items-center justify-center">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-xs text-muted uppercase">Trend Science</p>
                <p className="text-sm font-semibold text-fg">7-Day Moving Average</p>
              </div>
            </div>
            <div className="rounded-2xl bg-surface-elevated border border-border p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-soft border border-primary/20 text-primary flex items-center justify-center">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-xs text-muted uppercase">Architecture</p>
                <p className="text-sm font-semibold text-fg">Offline SQLite + JSON</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.screens.map((screen, idx) => (
              <a
                key={screen.id}
                href={`#${screen.id}`}
                className="px-3 py-1.5 rounded-full bg-surface-elevated border border-border hover:border-primary/50 hover:text-primary font-mono text-xs text-muted transition-colors"
              >
                {String(idx + 1).padStart(2, "0")} · {screen.tag[locale]}
              </a>
            ))}
          </div>
        </motion.section>

        <section className="space-y-8">
          {project.screens.map((screen, index) => {
            const isEven = index % 2 === 0
            return (
              <motion.article
                key={screen.id}
                id={screen.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4 }}
                className="scroll-mt-24 rounded-3xl border border-border bg-surface p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs hover:border-primary/35 transition-colors"
              >
                <div
                  className={`lg:col-span-5 flex justify-center ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="p-2.5 rounded-[2.25rem] bg-surface-elevated border border-border shadow-xl">
                    <div className="relative w-[240px] sm:w-[260px] aspect-[9/19.5] rounded-[1.85rem] overflow-hidden bg-bg">
                      <Image
                        src={screen.image}
                        fill
                        sizes="260px"
                        alt={screen.title[locale]}
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 space-y-4 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded-lg bg-primary text-white font-mono text-xs font-bold">
                      #{String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-primary-soft border border-primary/20 font-mono text-xs text-primary">
                      {screen.tag[locale]}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-fg">
                    {screen.title[locale]}
                  </h2>

                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    {screen.description[locale]}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                    {screen.highlights[locale].map((chip) => (
                      <div
                        key={chip}
                        className="rounded-xl bg-surface-elevated border border-border px-3.5 py-2.5 flex items-center gap-2 text-xs text-fg"
                      >
                        <span className="w-2 h-2 rounded-full shrink-0 bg-primary" />
                        <span>{chip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </section>
      </main>
    </div>
  )
}

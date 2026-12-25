"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CheckCircle2, ChevronLeft, ChevronRight, Sparkles } from "lucide-react"
import { motion } from "motion/react"
import LocaleToggle from "@/components/layout/LocaleToggle"
import ThemeToggle from "@/components/layout/ThemeToggle"
import { useLocale } from "@/components/ui/LocaleProvider"
import type { ProjectWalkthrough } from "@/data/projectWalkthroughs"

export default function HafizFlowShowcase({ project }: { project: ProjectWalkthrough }) {
  const { locale } = useLocale()
  const [activeIndex, setActiveIndex] = useState(0)
  const screens = project.screens
  const activeScreen = screens[activeIndex]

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
              <Sparkles className="w-3.5 h-3.5" />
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
          className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-10 shadow-xs bg-grid-pattern"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <Image
              src="/portfolio/hafiz-flow/cover.png"
              width={96}
              height={96}
              alt="Hafiz Flow Logo"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border border-border shadow-md object-cover bg-surface-elevated"
            />
            <div className="flex-1 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-soft border border-primary/20 font-mono text-xs text-primary">
                <span>114 Surahs · WatchOS · Offline-First</span>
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
              <div className="flex flex-wrap gap-2 pt-1">
                {project.badges.map((badge) => (
                  <span
                    key={badge}
                    className="px-2.5 py-1 rounded-lg bg-surface-elevated border border-border font-mono text-xs text-fg"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        <section className="space-y-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <h2 className="text-xl sm:text-2xl font-bold text-fg">
              {locale === "th"
                ? `เจาะลึกการทำงานแต่ละหน้าจอ (${screens.length} หน้า)`
                : `Screen-by-Screen Walkthrough (${screens.length} Screens)`}
            </h2>
            <span className="font-mono text-xs text-muted">
              {locale === "th" ? "คลิกเลือกหน้าจอเพื่อดูรายละเอียด" : "Click any screen to inspect"}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {screens.map((screen, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs transition-all border ${
                    isActive
                      ? "bg-primary text-white border-primary font-semibold shadow-md shadow-primary/20"
                      : "bg-surface text-muted border-border hover:border-primary/40 hover:text-fg"
                  }`}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{screen.tag[locale]}</span>
                </button>
              )
            })}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col items-center gap-4">
            <div className="relative p-3 rounded-[2.5rem] bg-surface border border-border shadow-xl">
              <div className="relative w-[270px] sm:w-[300px] aspect-[9/19.5] rounded-[2rem] overflow-hidden bg-surface-elevated">
                <Image
                  key={activeScreen.image}
                  src={activeScreen.image}
                  fill
                  sizes="300px"
                  alt={activeScreen.title[locale]}
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous screen"
                onClick={() => setActiveIndex((prev) => (prev - 1 + screens.length) % screens.length)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-border text-fg hover:bg-primary hover:text-white hover:border-primary transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="font-mono text-xs text-fg px-3 py-1 rounded-full bg-surface border border-border">
                {String(activeIndex + 1).padStart(2, "0")} / {String(screens.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label="Next screen"
                onClick={() => setActiveIndex((prev) => (prev + 1) % screens.length)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-border text-fg hover:bg-primary hover:text-white hover:border-primary transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {screens.map((screen, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`w-full text-left rounded-2xl p-5 border transition-all ${
                    isActive
                      ? "bg-surface border-primary shadow-md shadow-primary/10"
                      : "bg-surface/60 border-border hover:border-primary/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-primary">
                      <span className="px-2 py-0.5 rounded-md bg-primary-soft border border-primary/20">
                        #{String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{screen.tag[locale]}</span>
                    </span>
                    {isActive && (
                      <span className="font-mono text-[11px] text-primary font-medium">
                        {locale === "th" ? "กำลังแสดง" : "Active"}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-fg mb-1.5">
                    {screen.title[locale]}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mb-3">
                    {screen.description[locale]}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {screen.highlights[locale].map((chip) => (
                      <span
                        key={chip}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-elevated border border-border text-xs text-fg"
                      >
                        <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                        <span>{chip}</span>
                      </span>
                    ))}
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}

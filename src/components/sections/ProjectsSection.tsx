"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, ChevronLeft, ChevronRight, Code2, ExternalLink, Images, X } from "lucide-react"
import Reveal from "@/components/ui/Reveal"
import SectionHeader from "@/components/ui/SectionHeader"
import { useLocale } from "@/components/ui/LocaleProvider"
import projectsData from "@/data/projects.json" with { type: "json" }
import type { Project, ProjectCategory } from "@/types/portfolio"

type FilterOption = "all" | ProjectCategory

const projects = projectsData as Project[]

export default function ProjectsSection() {
  const { t } = useLocale()
  const [filter, setFilter] = useState<FilterOption>("all")
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [slideIndex, setSlideIndex] = useState(0)

  const counts = {
    all: projects.length,
    web: projects.filter((p) => p.category === "web").length,
    mobile: projects.filter((p) => p.category === "mobile").length,
  }

  const filteredProjects =
    filter === "all" ? projects : projects.filter((p) => p.category === filter)

  const filterTabs: { key: FilterOption; label: string; count: number }[] = [
    { key: "all", label: t.projects.filters.all, count: counts.all },
    { key: "web", label: t.projects.filters.web, count: counts.web },
    { key: "mobile", label: t.projects.filters.mobile, count: counts.mobile },
  ]

  const openGallery = (project: Project, startIndex = 0) => {
    setActiveProject(project)
    setSlideIndex(startIndex)
  }

  const closeGallery = () => {
    setActiveProject(null)
    setSlideIndex(0)
  }

  useEffect(() => {
    if (!activeProject) return
    const total = activeProject.files.length
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeGallery()
      if (e.key === "ArrowRight") setSlideIndex((prev) => (prev + 1) % total)
      if (e.key === "ArrowLeft") setSlideIndex((prev) => (prev - 1 + total) % total)
    }
    window.addEventListener("keydown", onKeyDown)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = ""
    }
  }, [activeProject])

  return (
    <section id="projects" className="py-20 px-6 bg-surface-elevated/50 border-y border-border scroll-mt-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeader
            index={t.projects.index}
            title={t.projects.title}
            subtitle={t.projects.subtitle}
          />
        </Reveal>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {filterTabs.map((tab) => {
            const isActive = filter === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-medium transition-all border ${
                  isActive
                    ? "bg-primary text-white border-primary shadow-md shadow-primary/20"
                    : "bg-surface text-muted border-border hover:text-fg hover:border-primary/40"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[11px] leading-none ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-surface-elevated text-muted"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, index) => {
            const localized = t.projects.items[project.title]
            const title = localized?.title ?? project.title
            const description = localized?.description ?? project.description

            return (
              <Reveal key={project.title + index} delay={(index % 2) * 0.08}>
                <article className="h-full group flex flex-col rounded-2xl bg-surface border border-border overflow-hidden hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                <button
                  type="button"
                  onClick={() => openGallery(project, 0)}
                  className="relative w-full aspect-video bg-surface-elevated overflow-hidden text-left"
                  aria-label={`Preview ${title} screenshots`}
                >
                  <Image
                    src={project.thumbnail}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    alt={project.alt || title}
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-103"
                  />
                  {project.files.length > 0 && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface/90 backdrop-blur-xs border border-border text-xs font-mono text-fg shadow-xs">
                      <Images className="w-3.5 h-3.5 text-primary" />
                      <span>{project.files.length}</span>
                    </span>
                  )}
                </button>

                <div className="flex flex-col flex-1 p-6 gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold text-fg group-hover:text-primary transition-colors">
                      {title}
                    </h3>
                    <div className="flex items-center gap-2 shrink-0">
                      {project.slug && (
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary text-white hover:bg-primary-hover text-xs font-mono font-medium transition-colors shadow-xs"
                        >
                          <span>{t.projects.viewScreens}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                      {project.repo && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface-elevated text-fg border border-border hover:border-primary/40 hover:text-primary text-xs font-mono font-medium transition-colors"
                        >
                          <Code2 className="w-3.5 h-3.5" />
                          <span>{t.projects.code}</span>
                        </a>
                      )}
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary-soft text-primary hover:bg-primary hover:text-white text-xs font-mono font-medium transition-colors"
                        >
                          <span>{t.projects.demo}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-muted whitespace-pre-line leading-relaxed flex-1">
                    {description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-border/70">
                    {project.tech.map((tech) => (
                      <span
                        key={tech.label}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-elevated border border-border text-xs font-mono text-fg whitespace-nowrap"
                      >
                        <span className="flex items-center justify-center w-4 h-4 shrink-0">
                          <Image
                            src={tech.icon}
                            width={14}
                            height={14}
                            alt={tech.alt}
                            className="w-auto h-auto max-w-full max-h-full object-contain"
                          />
                        </span>
                        <span>{tech.label}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </article>
              </Reveal>
            )
          })}
        </div>
      </div>

      {activeProject && activeProject.files.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={closeGallery}
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-surface border border-border p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-lg font-bold text-fg">
                  {t.projects.items[activeProject.title]?.title ?? activeProject.title}
                </h3>
                <p className="font-mono text-xs text-muted">
                  {t.projects.screenshotOf(slideIndex + 1, activeProject.files.length)}
                </p>
              </div>
              <button
                type="button"
                onClick={closeGallery}
                aria-label="Close gallery"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface-elevated text-fg hover:border-primary/50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-video w-full rounded-xl bg-surface-elevated overflow-hidden border border-border">
              <Image
                src={activeProject.files[slideIndex].src}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                alt={activeProject.files[slideIndex].alt}
                className="object-contain p-2"
              />
              {activeProject.files.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() =>
                      setSlideIndex((prev) => (prev - 1 + activeProject.files.length) % activeProject.files.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface/90 border border-border text-fg hover:text-primary shadow-md"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() =>
                      setSlideIndex((prev) => (prev + 1) % activeProject.files.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface/90 border border-border text-fg hover:text-primary shadow-md"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

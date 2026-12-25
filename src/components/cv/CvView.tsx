"use client"

import Link from "next/link"
import { ArrowLeft, Globe, Mail, MapPin, Printer } from "lucide-react"
import LocaleToggle from "@/components/layout/LocaleToggle"
import ThemeToggle from "@/components/layout/ThemeToggle"
import { useLocale } from "@/components/ui/LocaleProvider"
import experiencesData from "@/data/experiences.json" with { type: "json" }
import { PROFILE, SKILLS } from "@/data/portfolio"
import projectsData from "@/data/projects.json" with { type: "json" }
import type { Experience, Project } from "@/types/portfolio"

const experiences = experiencesData as Experience[]
const projects = projectsData as Project[]

export default function CvView() {
  const { t } = useLocale()

  const skillGroups = [
    {
      label: t.cv.frontend,
      items: SKILLS.filter((s) => s.category === "Frontend"),
    },
    {
      label: t.cv.styling,
      items: SKILLS.filter((s) => s.category === "Styling & UI"),
    },
    {
      label: t.cv.backendTools,
      items: SKILLS.filter((s) => s.category === "Backend & Tools"),
    },
  ]

  const bornHighlight = t.about.highlights[1]

  return (
    <div className="min-h-screen bg-bg text-fg print:bg-white print:text-slate-900">
      <header className="sticky top-0 z-40 border-b border-border bg-surface/85 backdrop-blur-md print:hidden">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.cv.backToPortfolio}</span>
          </Link>

          <div className="flex items-center gap-2">
            <LocaleToggle />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 h-9 px-3.5 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-medium shadow-sm transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{t.cv.printOrSavePdf}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-12 print:p-0 print:max-w-none">
        <article className="rounded-3xl bg-surface border border-border p-6 sm:p-10 shadow-sm space-y-8 print:rounded-none print:border-0 print:shadow-none print:p-0 print:bg-white print:text-slate-900 print:space-y-5">
          {/* Header */}
          <div className="border-b border-border pb-6 print:border-slate-200 print:pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-fg print:text-slate-900">
                {PROFILE.name}
              </h1>
              <p className="text-base sm:text-lg font-medium text-primary mt-1 print:text-indigo-700">
                Front-End &amp; Flutter Mobile Developer
              </p>
              {bornHighlight && (
                <p className="text-xs text-muted mt-1 print:text-slate-600">
                  {bornHighlight.label}: {bornHighlight.value} · {t.about.highlights[0]?.value}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:items-end gap-1.5 text-xs sm:text-sm text-muted print:text-slate-700">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-primary print:text-indigo-700" />
                <span>{PROFILE.email}</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary print:text-indigo-700" />
                <span>{t.contact.location}</span>
              </span>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <a
                  href="https://supanai-portfolio-mauve.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-primary transition-colors"
                >
                  <Globe className="w-3 h-3 text-primary print:text-indigo-700" />
                  <span>Portfolio</span>
                </a>
                <span>·</span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  GitHub
                </a>
                <span>·</span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Summary */}
          <section className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-primary print:text-indigo-700">
              {t.cv.summary}
            </h2>
            <p className="text-sm text-muted leading-relaxed print:text-slate-700">
              {t.about.bio}
            </p>
          </section>

          {/* Experience */}
          <section className="space-y-4 print:space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-primary print:text-indigo-700">
              {t.cv.experience}
            </h2>
            <div className="space-y-5 print:space-y-3">
              {experiences.map((exp, index) => {
                const localized = t.experience.items[index]
                const position = localized?.position ?? exp.position
                const location = localized?.location ?? exp.location
                const period = localized?.period ?? `${exp.startDate} – ${exp.endDate}`
                const responsibilities =
                  localized?.responsibilities ?? exp.responsibilities.map((r) => r.description)

                return (
                  <div key={exp.company + index} className="space-y-1.5 break-inside-avoid">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <div>
                        <h3 className="text-base font-bold text-fg print:text-slate-900">
                          {position}
                        </h3>
                        <p className="text-sm font-medium text-fg/80 print:text-slate-700">
                          {exp.company} · {location}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-muted shrink-0 print:text-slate-600">
                        {period}
                      </span>
                    </div>
                    <ul className="space-y-1 text-xs sm:text-sm text-muted print:text-slate-700">
                      {responsibilities.map((desc, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0 print:bg-indigo-700" />
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Skills */}
          <section className="space-y-3 break-inside-avoid">
            <h2 className="text-sm font-bold uppercase tracking-wider text-primary print:text-indigo-700">
              {t.cv.skills}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {skillGroups.map((group) => (
                <div
                  key={group.label}
                  className="rounded-xl bg-surface-elevated border border-border p-3.5 print:bg-slate-50 print:border-slate-200"
                >
                  <h3 className="text-xs font-semibold text-fg mb-2 print:text-slate-900">
                    {group.label}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill.label}
                        className="px-2 py-0.5 rounded-md bg-surface border border-border text-xs text-muted print:bg-white print:border-slate-200 print:text-slate-700"
                      >
                        {skill.label}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Key Projects */}
          <section className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-primary print:text-indigo-700">
              {t.cv.projects}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {projects.map((project, index) => {
                const localized = t.projects.items[project.title]
                const title = localized?.title ?? project.title
                const description = (localized?.description ?? project.description).split("\n")[0]

                return (
                  <div
                    key={project.title + index}
                    className="rounded-xl bg-surface-elevated border border-border p-3.5 space-y-1.5 break-inside-avoid print:bg-slate-50 print:border-slate-200"
                  >
                    <h3 className="text-sm font-bold text-fg print:text-slate-900">{title}</h3>
                    <p className="text-xs text-muted line-clamp-2 print:text-slate-700">
                      {description}
                    </p>
                    <p className="text-[11px] font-medium text-primary print:text-indigo-700">
                      {project.tech.map((item) => item.label).join(" · ")}
                    </p>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Education */}
          <section className="space-y-3 break-inside-avoid">
            <h2 className="text-sm font-bold uppercase tracking-wider text-primary print:text-indigo-700">
              {t.cv.education}
            </h2>
            <div className="space-y-3">
              {t.education.items.map((item, index) => (
                <div
                  key={item.institution + index}
                  className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                >
                  <div>
                    <h3 className="text-sm font-bold text-fg print:text-slate-900">
                      {item.institution}
                    </h3>
                    <p className="text-xs text-muted print:text-slate-700">
                      {item.degree}
                      {item.faculty ? ` · ${item.faculty}` : ""}
                      {item.gpa ? ` (${item.gpaLabel} ${item.gpa})` : ""}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-muted shrink-0 print:text-slate-600">
                    {item.period}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </article>
      </main>
    </div>
  )
}

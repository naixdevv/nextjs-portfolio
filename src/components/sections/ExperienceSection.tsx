"use client"

import Image from "next/image"
import { Briefcase, Calendar, MapPin } from "lucide-react"
import Reveal from "@/components/ui/Reveal"
import SectionHeader from "@/components/ui/SectionHeader"
import { useLocale } from "@/components/ui/LocaleProvider"
import experiencesData from "@/data/experiences.json" with { type: "json" }
import type { Experience } from "@/types/portfolio"

const experiences = experiencesData as Experience[]

export default function ExperienceSection() {
  const { t } = useLocale()

  return (
    <section id="experience" className="py-20 px-6 bg-surface-elevated/50 border-y border-border scroll-mt-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeader
            index={t.experience.index}
            title={t.experience.title}
            subtitle={t.experience.subtitle}
          />
        </Reveal>

        <div className="relative space-y-6 before:hidden md:before:block before:absolute before:left-[1.95rem] before:top-4 before:bottom-4 before:w-px before:bg-border">
          {experiences.map((exp, index) => {
            const localized = t.experience.items[index]
            const position = localized?.position ?? exp.position
            const location = localized?.location ?? exp.location
            const period = localized?.period ?? `${exp.startDate} – ${exp.endDate}`
            const responsibilities =
              localized?.responsibilities ?? exp.responsibilities.map((r) => r.description)

            return (
              <Reveal key={exp.company + index} delay={index * 0.08}>
                <div className="relative flex flex-col md:flex-row gap-5 rounded-2xl bg-surface border border-border p-6 hover:border-primary/40 transition-colors shadow-xs">
                <div className="shrink-0">
                  {exp.logo ? (
                    <Image
                      src={exp.logo}
                      width={64}
                      height={64}
                      alt={exp.company}
                      className="w-16 h-16 object-cover rounded-xl border border-border bg-surface-elevated"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-xl border border-primary/20 bg-primary-soft text-primary flex items-center justify-center">
                      <Briefcase className="w-7 h-7" />
                    </div>
                  )}
                </div>

                <div className="flex-1 flex flex-col gap-3">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-bold text-fg">{position}</h3>
                      <p className="text-sm font-medium text-primary flex flex-wrap items-center gap-2 mt-0.5">
                        <span>{exp.company}</span>
                        <span className="text-border">•</span>
                        <span className="inline-flex items-center gap-1 text-muted font-normal">
                          <MapPin className="w-3.5 h-3.5" />
                          {location}
                        </span>
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-surface-elevated border border-border font-mono text-xs text-muted whitespace-nowrap">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      {period}
                    </span>
                  </div>

                  <ul className="space-y-1.5 text-sm text-muted">
                    {responsibilities.map((description, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                        <span className="leading-relaxed">{description}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

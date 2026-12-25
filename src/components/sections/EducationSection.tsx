"use client"

import Image from "next/image"
import { GraduationCap } from "lucide-react"
import Reveal from "@/components/ui/Reveal"
import SectionHeader from "@/components/ui/SectionHeader"
import { useLocale } from "@/components/ui/LocaleProvider"
import { EDUCATION } from "@/data/portfolio"

export default function EducationSection() {
  const { t } = useLocale()

  return (
    <section id="education" className="py-20 px-6 scroll-mt-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeader
            index={t.education.index}
            title={t.education.title}
            subtitle={t.education.subtitle}
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-2xl bg-surface border border-border p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start hover:border-primary/40 transition-colors shadow-xs">
          <div className="shrink-0 p-2 rounded-2xl bg-surface-elevated border border-border">
            <Image
              src={EDUCATION.logo}
              width={88}
              height={88}
              alt={t.education.institution}
              className="w-20 h-20 object-contain"
            />
          </div>

          <div className="flex-1 flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h3 className="text-xl sm:text-2xl font-bold text-fg">
                {t.education.institution}
              </h3>
              <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-primary-soft text-primary font-mono text-xs font-medium">
                <GraduationCap className="w-3.5 h-3.5" />
                {t.education.period}
              </span>
            </div>

            <p className="text-base font-medium text-fg/90">{t.education.degree}</p>
            <p className="text-sm text-muted">
              {t.education.faculty} ·{" "}
              <span className="font-mono text-fg">
                {t.education.gpaLabel} {EDUCATION.gpa}
              </span>
            </p>
            <p className="text-sm text-muted">
              <span className="font-medium text-fg">{t.education.capstoneLabel}</span>{" "}
              {t.education.capstone}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {t.education.coursework.map((course) => (
                <span
                  key={course}
                  className="px-2.5 py-1 rounded-lg bg-surface-elevated border border-border font-mono text-xs text-muted"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  )
}

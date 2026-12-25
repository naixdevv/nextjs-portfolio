"use client"

import Image from "next/image"
import { GraduationCap, School } from "lucide-react"
import Reveal from "@/components/ui/Reveal"
import SectionHeader from "@/components/ui/SectionHeader"
import { useLocale } from "@/components/ui/LocaleProvider"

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

        <div className="space-y-4">
          {t.education.items.map((item, index) => (
            <Reveal key={item.institution + index} delay={index * 0.08}>
              <div className="rounded-2xl bg-surface border border-border p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start hover:border-primary/40 transition-colors shadow-xs">
                <div className="shrink-0">
                  {item.logo ? (
                    <div className="p-2 rounded-2xl bg-surface-elevated border border-border">
                      <Image
                        src={item.logo}
                        width={88}
                        height={88}
                        alt={item.institution}
                        className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border border-primary/20 bg-primary-soft text-primary flex items-center justify-center">
                      <School className="w-8 h-8" />
                    </div>
                  )}
                </div>

                <div className="flex-1 flex flex-col gap-2.5 w-full">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-fg">
                      {item.institution}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-primary-soft text-primary font-mono text-xs font-medium whitespace-nowrap">
                      <GraduationCap className="w-3.5 h-3.5" />
                      {item.period}
                    </span>
                  </div>

                  <p className="text-base font-medium text-fg/90">{item.degree}</p>

                  {item.faculty && (
                    <p className="text-sm text-muted">
                      {item.faculty}
                      {item.gpa && (
                        <>
                          {" "}·{" "}
                          <span className="font-mono text-fg">
                            {item.gpaLabel} {item.gpa}
                          </span>
                        </>
                      )}
                    </p>
                  )}

                  {item.capstone && (
                    <p className="text-sm text-muted">
                      <span className="font-medium text-fg">{item.capstoneLabel}</span>{" "}
                      {item.capstone}
                    </p>
                  )}

                  {item.coursework && item.coursework.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {item.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-2.5 py-1 rounded-lg bg-surface-elevated border border-border font-mono text-xs text-muted"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

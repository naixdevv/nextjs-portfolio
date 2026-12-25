"use client"

import Image from "next/image"
import Reveal from "@/components/ui/Reveal"
import SectionHeader from "@/components/ui/SectionHeader"
import { useLocale } from "@/components/ui/LocaleProvider"
import { SKILLS } from "@/data/portfolio"

export default function SkillsSection() {
  const { t } = useLocale()

  return (
    <section id="skills" className="py-20 px-6 scroll-mt-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeader
            index={t.skills.index}
            title={t.skills.title}
            subtitle={t.skills.subtitle}
          />
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4">
          {SKILLS.map((skill, index) => (
            <Reveal key={skill.label} delay={index * 0.03} y={14}>
              <div className="h-full group flex flex-col items-center justify-center gap-3 p-4 rounded-2xl bg-surface border border-border hover:border-primary/40 hover:-translate-y-1 transition-all duration-200 shadow-xs">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-surface-elevated border border-border/60 group-hover:border-primary/30 transition-colors">
                  <Image
                    src={skill.src}
                    width={32}
                    height={32}
                    alt={skill.alt}
                    className={`w-auto h-auto max-w-8 max-h-8 object-contain transition-transform duration-300 group-hover:scale-110 ${
                      skill.invertOnDark ? "dark:invert" : ""
                    }`}
                  />
                </div>
                <span className="font-mono text-xs font-medium text-fg text-center">
                  {skill.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

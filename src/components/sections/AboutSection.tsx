"use client"

import Reveal from "@/components/ui/Reveal"
import SectionHeader from "@/components/ui/SectionHeader"
import { useLocale } from "@/components/ui/LocaleProvider"

export default function AboutSection() {
  const { t } = useLocale()

  return (
    <section id="about" className="py-20 px-6 scroll-mt-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeader
            index={t.about.index}
            title={t.about.title}
            subtitle={t.about.subtitle}
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Reveal delay={0.08} className="lg:col-span-2">
            <div className="h-full rounded-2xl bg-surface border border-border p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-2 font-mono text-xs text-primary mb-4">
                <span className="inline-block w-2 h-2 rounded-full bg-primary" />
                <span>README.md</span>
              </div>
              <p className="text-base sm:text-lg text-muted leading-relaxed">
                {t.about.bio}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {t.about.highlights.map((item, idx) => (
              <Reveal key={item.label} delay={0.12 + idx * 0.06}>
                <div className="h-full rounded-2xl bg-surface border border-border p-5 flex flex-col justify-center gap-1 hover:border-primary/40 transition-colors">
                  <span className="font-mono text-xs text-muted uppercase tracking-wider">
                    {item.label}
                  </span>
                  <span className="text-lg font-bold text-fg">
                    {item.value}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import SectionHeader from "@/components/ui/SectionHeader"
import { PROFILE } from "@/data/portfolio"

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-6 scroll-mt-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          index="01"
          title="About Me"
          subtitle="A quick overview of my background, engineering mindset, and what I build."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-2xl bg-surface border border-border p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2 font-mono text-xs text-primary mb-4">
              <span className="inline-block w-2 h-2 rounded-full bg-primary" />
              <span>README.md</span>
            </div>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              {PROFILE.about}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {PROFILE.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-surface border border-border p-5 flex flex-col justify-center gap-1 hover:border-primary/40 transition-colors"
              >
                <span className="font-mono text-xs text-muted uppercase tracking-wider">
                  {item.label}
                </span>
                <span className="text-lg font-bold text-fg">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

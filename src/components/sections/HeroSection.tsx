"use client"

import Image from "next/image"
import { ArrowDownToLine, Mail, Sparkles } from "lucide-react"
import { motion } from "motion/react"
import SocialLinks from "@/components/ui/SocialLinks"
import { useLocale } from "@/components/ui/LocaleProvider"
import { PROFILE } from "@/data/portfolio"

export default function HeroSection() {
  const { t } = useLocale()

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28 px-6 bg-grid-pattern border-b border-border"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[36rem] h-[20rem] rounded-full bg-primary/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl flex flex-col items-center text-center gap-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border shadow-xs"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-mono text-xs text-muted">
            &lt;{t.hero.role.replace(/\s+/g, "")} /&gt;
          </span>
          <Sparkles className="w-3.5 h-3.5 text-primary" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="relative"
        >
          <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-primary via-accent to-primary opacity-60 blur-sm" />
          <Image
            src={PROFILE.avatar}
            width={144}
            height={144}
            alt={PROFILE.name}
            priority
            className="relative object-cover rounded-full aspect-square border-2 border-surface bg-surface"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16 }}
          className="flex flex-col items-center gap-3"
        >
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-fg">
            {t.hero.greeting}{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {t.hero.name}
            </span>
          </h1>
          <p className="font-mono text-sm sm:text-base text-primary font-medium">
            {t.hero.role} · {t.hero.location}
          </p>
          <p className="max-w-xl text-base sm:text-lg text-muted leading-relaxed">
            {t.hero.tagline}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="flex flex-wrap items-center justify-center gap-3 pt-2"
        >
          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvFilename}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5"
          >
            <ArrowDownToLine className="w-4 h-4" />
            <span>{t.hero.downloadCv}</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-surface hover:bg-surface-elevated text-fg border border-border hover:border-primary/40 text-sm font-semibold transition-all hover:-translate-y-0.5"
          >
            <Mail className="w-4 h-4 text-primary" />
            <span>{t.hero.contactMe}</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
        >
          <SocialLinks />
        </motion.div>
      </div>
    </section>
  )
}

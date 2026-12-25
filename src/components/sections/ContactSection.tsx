"use client"

import { useState } from "react"
import { Check, Copy, Mail, MapPin, Send } from "lucide-react"
import Reveal from "@/components/ui/Reveal"
import SectionHeader from "@/components/ui/SectionHeader"
import SocialLinks from "@/components/ui/SocialLinks"
import { useLocale } from "@/components/ui/LocaleProvider"
import { PROFILE } from "@/data/portfolio"

export default function ContactSection() {
  const { t } = useLocale()
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  }

  return (
    <section id="contact" className="py-20 px-6 bg-surface-elevated/50 border-t border-border scroll-mt-20">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <SectionHeader
            index={t.contact.index}
            title={t.contact.title}
            subtitle={t.contact.subtitle}
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-2xl bg-surface border border-border p-8 sm:p-10 text-center shadow-xs flex flex-col items-center gap-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-soft text-primary border border-primary/20">
            <Mail className="w-6 h-6" />
          </div>

          <p className="max-w-lg text-sm sm:text-base text-muted leading-relaxed">
            {t.contact.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5"
            >
              <Send className="w-4 h-4" />
              <span>{t.contact.sendEmail}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-surface-elevated hover:border-primary/40 text-fg border border-border text-sm font-mono transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>{t.contact.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-primary" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-muted pt-2">
            <MapPin className="w-3.5 h-3.5 text-primary" />
            <span>{t.contact.location}</span>
          </div>

          <SocialLinks showLabels className="justify-center pt-1" />
        </div>
        </Reveal>
      </div>
    </section>
  )
}

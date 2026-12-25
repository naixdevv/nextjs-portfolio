"use client"

import { createContext, useContext, useSyncExternalStore } from "react"
import { TRANSLATIONS, type LocalizedText } from "@/data/i18n"
import type { Locale } from "@/types/portfolio"

interface LocaleContextValue {
  locale: Locale
  t: LocalizedText
  toggleLocale: () => void
  setLocale: (locale: Locale) => void
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined)

const LOCALE_EVENT = "locale-change"
const STORAGE_KEY = "locale"

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback)
  window.addEventListener(LOCALE_EVENT, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(LOCALE_EVENT, callback)
  }
}

function getSnapshot(): Locale {
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored === "th" ? "th" : "en"
}

function getServerSnapshot(): Locale {
  return "en"
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const setLocale = (nextLocale: Locale) => {
    localStorage.setItem(STORAGE_KEY, nextLocale)
    document.documentElement.lang = nextLocale
    window.dispatchEvent(new Event(LOCALE_EVENT))
  }

  const toggleLocale = () => {
    setLocale(locale === "en" ? "th" : "en")
  }

  return (
    <LocaleContext.Provider
      value={{
        locale,
        t: TRANSLATIONS[locale],
        toggleLocale,
        setLocale,
      }}
    >
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider")
  }
  return context
}

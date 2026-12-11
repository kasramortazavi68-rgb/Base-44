import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Locale = 'fa' | 'zh' | 'en'

const STORAGE_KEY = 'tazari-locale'

type LocaleValue = {
  locale: Locale
  dir: 'rtl' | 'ltr'
  setLocale: (next: Locale) => void
}

const LocaleContext = createContext<LocaleValue | null>(null)

const LANG: Record<Locale, string> = { fa: 'fa', zh: 'zh-CN', en: 'en' }

const readStored = (): Locale => {
  if (typeof window === 'undefined') return 'fa'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  return stored === 'zh' || stored === 'en' ? stored : 'fa'
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(readStored)

  useEffect(() => {
    const root = document.documentElement
    root.lang = LANG[locale]
    root.dir = locale === 'fa' ? 'rtl' : 'ltr'
    window.localStorage.setItem(STORAGE_KEY, locale)
  }, [locale])

  const value = useMemo<LocaleValue>(
    () => ({ locale, dir: locale === 'fa' ? 'rtl' : 'ltr', setLocale }),
    [locale],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const value = useContext(LocaleContext)
  if (!value) throw new Error('useLocale must be used inside LocaleProvider')
  return value
}

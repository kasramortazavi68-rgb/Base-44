import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Locale = 'fa' | 'zh'

const STORAGE_KEY = 'tazari-locale'

type LocaleValue = {
  locale: Locale
  dir: 'rtl' | 'ltr'
  setLocale: (next: Locale) => void
}

const LocaleContext = createContext<LocaleValue | null>(null)

const readStored = (): Locale => {
  if (typeof window === 'undefined') return 'fa'
  return window.localStorage.getItem(STORAGE_KEY) === 'zh' ? 'zh' : 'fa'
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(readStored)

  useEffect(() => {
    const root = document.documentElement
    root.lang = locale === 'zh' ? 'zh-CN' : 'fa'
    root.dir = locale === 'zh' ? 'ltr' : 'rtl'
    window.localStorage.setItem(STORAGE_KEY, locale)
  }, [locale])

  const value = useMemo<LocaleValue>(
    () => ({ locale, dir: locale === 'zh' ? 'ltr' : 'rtl', setLocale }),
    [locale],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const value = useContext(LocaleContext)
  if (!value) throw new Error('useLocale must be used inside LocaleProvider')
  return value
}

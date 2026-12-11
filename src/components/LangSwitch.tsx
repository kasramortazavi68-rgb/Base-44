import { useLocale, type Locale } from '../i18n/locale'
import { useCopy } from '../i18n/ui'
import './lang-switch.css'

type Props = { tone?: 'dark' | 'light' }

const ORDER: { locale: Locale; lang: string; key: 'fa' | 'zh' | 'en' }[] = [
  { locale: 'fa', lang: 'fa', key: 'fa' },
  { locale: 'zh', lang: 'zh-CN', key: 'zh' },
  { locale: 'en', lang: 'en', key: 'en' },
]

export default function LangSwitch({ tone = 'dark' }: Props) {
  const { locale, setLocale } = useLocale()
  const t = useCopy()

  return (
    <div className={`lang-switch lang-switch--${tone}`} role="group" aria-label={t.lang.label}>
      {ORDER.map((item) => (
        <button
          key={item.locale}
          type="button"
          className={locale === item.locale ? 'is-active' : undefined}
          onClick={() => setLocale(item.locale)}
          aria-pressed={locale === item.locale}
          lang={item.lang}
        >
          {t.lang[item.key]}
        </button>
      ))}
    </div>
  )
}

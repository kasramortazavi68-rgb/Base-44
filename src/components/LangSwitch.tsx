import { useLocale } from '../i18n/locale'
import { useCopy } from '../i18n/ui'
import './lang-switch.css'

type Props = { tone?: 'dark' | 'light' }

export default function LangSwitch({ tone = 'dark' }: Props) {
  const { locale, setLocale } = useLocale()
  const t = useCopy()

  return (
    <div className={`lang-switch lang-switch--${tone}`} role="group" aria-label={t.lang.label}>
      <button
        type="button"
        className={locale === 'fa' ? 'is-active' : undefined}
        onClick={() => setLocale('fa')}
        aria-pressed={locale === 'fa'}
        lang="fa"
      >
        {t.lang.fa}
      </button>
      <button
        type="button"
        className={locale === 'zh' ? 'is-active' : undefined}
        onClick={() => setLocale('zh')}
        aria-pressed={locale === 'zh'}
        lang="zh-CN"
      >
        {t.lang.zh}
      </button>
    </div>
  )
}

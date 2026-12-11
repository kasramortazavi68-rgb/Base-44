import { useCopy } from '../i18n/ui'

export default function OriginFlags({ label = true }: { label?: boolean }) {
  const t = useCopy()

  return (
    <span className="origin" role="img" aria-label={t.common.importAria}>
      <span className="origin__flag">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="8" fill="#239f40" />
          <rect y="8" width="24" height="8" fill="#ffffff" />
          <rect y="16" width="24" height="8" fill="#da0000" />
          <path
            d="M12 9.4c.55.62.85 1.4.85 2.2 0 .95-.42 1.6-.85 2.05-.43-.45-.85-1.1-.85-2.05 0-.8.3-1.58.85-2.2z"
            fill="#da0000"
          />
        </svg>
      </span>
      <svg className="origin__arrow" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 12H5M10 7l-5 5 5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <span className="origin__flag">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" fill="#de2910" />
          <path d="M7.6 5.6l1.06 3.25H12l-2.7 1.96 1.04 3.24-2.74-2-2.73 2 1.04-3.24L3.2 8.85h3.34z" fill="#ffde00" />
          <circle cx="12.4" cy="6.6" r=".85" fill="#ffde00" />
          <circle cx="13.9" cy="8.4" r=".85" fill="#ffde00" />
          <circle cx="13.9" cy="10.8" r=".85" fill="#ffde00" />
          <circle cx="12.4" cy="12.6" r=".85" fill="#ffde00" />
        </svg>
      </span>
      {label && <span className="origin__label">{t.common.chinaImport}</span>}
    </span>
  )
}

import { Link } from 'react-router-dom'

export default function Logo({ large = false }: { large?: boolean }) {
  return (
    <Link to="/" className={`logo${large ? ' logo--large' : ''}`} aria-label="Meridian — home">
      <svg className="logo__mark" viewBox="0 0 36 36" aria-hidden="true">
        <path d="M6 28V8l12 13L30 8v20" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M6 33h24" stroke="currentColor" strokeWidth="1.6" opacity="0.45" />
      </svg>
      <span className="logo__type">
        <span className="logo__name">MERIDIAN</span>
        <span className="logo__sub">automotive import</span>
      </span>
    </Link>
  )
}

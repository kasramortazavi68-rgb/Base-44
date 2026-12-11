import { Link } from 'react-router-dom'
import { ArrowRight } from '../components/Icons'
import { useCopy } from '../i18n/ui'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

export default function NotFound() {
  const t = useCopy()
  usePageTitle(t.notFound.pageTitle)

  return (
    <section className="notfound">
      <div>
        <p className="mono">{t.notFound.code}</p>
        <h1>{t.notFound.title}</h1>
        <p>{t.notFound.text}</p>
        <Link to="/catalog" className="btn btn--solid">
          {t.notFound.cta}
          <ArrowRight />
        </Link>
      </div>
    </section>
  )
}

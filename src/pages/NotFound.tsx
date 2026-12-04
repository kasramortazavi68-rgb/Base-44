import { Link } from 'react-router-dom'
import { ArrowRight } from '../components/Icons'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

export default function NotFound() {
  usePageTitle('Not found — Meridian Automotive Import')

  return (
    <section className="notfound">
      <div>
        <p className="mono">Error 404</p>
        <h1>This page has left the depot.</h1>
        <p>
          The reference you were looking for is not published. Our full inventory holds
          12,000+ parts — start from the catalogue or send us the part number.
        </p>
        <Link to="/catalog" className="btn btn--solid">
          Back to the catalogue
          <ArrowRight />
        </Link>
      </div>
    </section>
  )
}

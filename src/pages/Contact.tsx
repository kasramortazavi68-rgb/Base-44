import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import QuoteForm from '../components/QuoteForm'
import { Mail, Pin } from '../components/Icons'
import { company } from '../data/site'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

export default function Contact() {
  usePageTitle('Contact — Meridian Automotive Import')
  const [params] = useSearchParams()
  const product = params.get('product') ?? undefined

  return (
    <>
      <PageHero
        eyebrow="Procurement desk"
        title={
          <>
            Tell us what
            <br />
            you need.
          </>
        }
        lead="Send a part number, a VIN or a description of the failure. A specialist replies with fitment, availability and freight — usually within one business day."
        meta={[
          { label: 'Desk hours', value: 'Mon – Fri · 08–19 CET' },
          { label: 'Urgent line', value: '24/7 for accounts' },
          { label: 'Reply', value: 'Within 1 business day' },
        ]}
      />

      <section className="contact">
        <div className="container contact__grid">
          <QuoteForm product={product} />

          <aside className="contact__aside">
            <div className="contact__block">
              <h3>Direct line</h3>
              <a href={company.phoneHref}>{company.phone}</a>
              <span className="mono">Mon – Fri · 08:00 – 19:00 CET</span>
            </div>

            <div className="contact__block">
              <h3>Email</h3>
              <a href={`mailto:${company.email}`}>{company.email}</a>
              <span className="mono">Attach VIN or part numbers</span>
            </div>

            <div className="contact__block">
              <h3>Head office</h3>
              <p>
                <Pin size={14} />
                <span>{company.address}</span>
              </p>
              <span className="mono">Visits by appointment</span>
            </div>

            <div className="contact__block">
              <h3>Existing accounts</h3>
              <p>
                Use your dedicated specialist’s direct line for VOR requests. Out of
                hours, the account line is monitored 24/7.
              </p>
              <a href={`mailto:${company.email}`} className="contact__link">
                <Mail size={14} />
                <span>Request account access</span>
              </a>
            </div>

            <div className="contact__block">
              <h3>Company details</h3>
              <p>{company.legal}</p>
              <span className="mono">VAT DE 812 447 906 · HRB 118 442</span>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

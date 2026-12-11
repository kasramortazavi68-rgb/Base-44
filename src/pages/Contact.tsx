import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import QuoteForm from '../components/QuoteForm'
import Reveal from '../components/Reveal'
import { Mail, Pin } from '../components/Icons'
import { useSite } from '../i18n/content'
import { useCopy } from '../i18n/ui'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

export default function Contact() {
  const t = useCopy()
  usePageTitle(t.contact.pageTitle)

  const { company, branches } = useSite()
  const [params] = useSearchParams()
  const product = params.get('product') ?? undefined

  return (
    <>
      <PageHero
        eyebrow={t.contact.eyebrow}
        title={
          <>
            {t.contact.titleA}
            <br />
            {t.contact.titleB}
          </>
        }
        lead={t.contact.lead}
        meta={[
          { label: t.contact.metaHours, value: t.contact.metaHoursValue },
          { label: t.contact.metaHotline, value: t.contact.metaHotlineValue },
          { label: t.contact.metaReply, value: t.contact.metaReplyValue },
        ]}
      />

      <section className="contact">
        <div className="container contact__grid">
          <QuoteForm product={product} />

          <aside className="contact__aside">
            <div className="contact__block">
              <h3>{t.contact.directLine}</h3>
              <a href={company.phoneHref} dir="ltr">
                {company.phone}
              </a>
              <span className="mono">{company.hours}</span>
            </div>

            <div className="contact__block">
              <h3>{t.contact.email}</h3>
              <a href={`mailto:${company.email}`} dir="ltr">
                {company.email}
              </a>
              <span className="mono">{t.contact.emailNote}</span>
            </div>

            <div className="contact__block">
              <h3>{t.contact.hq}</h3>
              <p>
                <Pin size={14} />
                <span>{company.address}</span>
              </p>
              <span className="mono">{t.contact.hqNote}</span>
            </div>

            <div className="contact__block">
              <h3>{t.contact.accounts}</h3>
              <p>{t.contact.accountsText}</p>
              <a href={`mailto:${company.email}`} className="contact__link">
                <Mail size={14} />
                <span>{t.contact.accountsLink}</span>
              </a>
            </div>

            <div className="contact__block">
              <h3>{t.contact.companyInfo}</h3>
              <p>{company.legal}</p>
              <span className="mono">{t.contact.companyIds}</span>
            </div>
          </aside>
        </div>
      </section>

      <section className="branches">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">{t.contact.branchesEyebrow}</p>
              <h2 className="title">{t.contact.branchesTitle}</h2>
            </div>
            <p className="gallery__note">{t.contact.branchesNote}</p>
          </div>

          <ul className="branch-grid">
            {branches.map((branch, index) => (
              <Reveal as="li" key={branch.name} className="branch" delay={index * 60}>
                <span className="mono">0{index + 1}</span>
                <strong>{branch.name}</strong>
                <span>{branch.address}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

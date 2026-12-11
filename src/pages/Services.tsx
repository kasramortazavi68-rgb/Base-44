import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { ArrowRight } from '../components/Icons'
import { useCopy } from '../i18n/ui'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

export default function Services() {
  const t = useCopy()
  usePageTitle(t.services.pageTitle)

  return (
    <>
      <PageHero
        eyebrow={t.services.eyebrow}
        title={
          <>
            {t.services.titleA}
            <br />
            {t.services.titleB}
          </>
        }
        lead={t.services.lead}
        meta={[
          { label: t.services.metaResponse, value: t.services.metaResponseValue },
          { label: t.services.metaLanes, value: t.services.metaLanesValue },
          { label: t.services.metaClaims, value: t.services.metaClaimsValue },
        ]}
      />

      <section className="services">
        <div className="container">
          <div className="svc-list">
            {t.services.items.map((service, index) => (
              <Reveal key={service.title} className="svc" delay={index * 50}>
                <span className="svc__num mono">0{index + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--warm">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">{t.services.processEyebrow}</p>
              <h2 className="title">{t.services.processTitle}</h2>
            </div>
            <Link to="/contact" className="text-link">
              {t.services.processLink}
              <ArrowRight size={14} />
            </Link>
          </div>
          <div className="process">
            {t.services.process.map((step, index) => (
              <Reveal key={step.title} className="process__step" delay={index * 70}>
                <span className="mono">{t.services.processStep.replace('{n}', String(index + 1))}</span>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

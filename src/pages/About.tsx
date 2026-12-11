import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { ArrowRight } from '../components/Icons'
import { useSite } from '../i18n/content'
import { useCopy } from '../i18n/ui'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

export default function About() {
  const t = useCopy()
  usePageTitle(t.about.pageTitle)

  const { coverage } = useSite()
  const statLabels = [t.about.stats.start, t.about.stats.branches, t.about.stats.agents, t.about.stats.models]

  return (
    <>
      <PageHero
        eyebrow={t.about.eyebrow}
        title={
          <>
            {t.about.titleA}
            <br />
            {t.about.titleB}
          </>
        }
        lead={t.about.lead}
        meta={[
          { label: t.about.metaStart, value: t.about.metaStartValue },
          { label: t.about.metaBranches, value: t.about.metaBranchesValue },
          { label: t.about.metaAgents, value: t.about.metaAgentsValue },
        ]}
      />

      <section className="about">
        <div className="container">
          <div className="about-intro">
            <Reveal>
              <div className="about-body">
                {t.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={120}>
              <figure className="brand-crest">
                <img src="/brand/tazari-crest.jpg" alt={t.about.crestAlt} loading="lazy" />
                <figcaption className="mono">{t.about.crestCaption}</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="container stats-band__grid">
          {t.about.statValues.map((value, index) => (
            <div key={statLabels[index]} className="stats-band__item">
              <strong>{value}</strong>
              <span>{statLabels[index]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">{t.about.timelineEyebrow}</p>
          <h2 className="title" style={{ marginTop: '1rem', maxWidth: '20ch' }}>
            {t.about.timelineTitleA}
            <br />
            {t.about.timelineTitleB}
          </h2>

          <ul className="timeline">
            {t.about.timeline.map((entry, index) => (
              <Reveal as="li" key={entry.year} delay={index * 50}>
                <span className="mono">{entry.year}</span>
                <div>
                  <strong>{entry.title}</strong>
                  <span>{entry.text}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--warm">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">{t.about.coverageEyebrow}</p>
              <h2 className="title">
                {t.about.coverageTitleA}
                <br />
                {t.about.coverageTitleB}
              </h2>
            </div>
            <p className="gallery__note">{t.about.coverageNote}</p>
          </div>

          <ul className="coverage">
            {coverage.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="agency">
            <div className="agency__body">
              <p className="eyebrow">{t.about.agencyEyebrow}</p>
              <div className="agency__marks">
                <img src="/brand/tazari-trading.jpg" alt={t.common.company} loading="lazy" />
                <img src="/brand/tazari-crest.jpg" alt={t.about.crestAlt} loading="lazy" />
              </div>
              <h2 className="title agency__title">{t.about.agencyTitle}</h2>
              <p>{t.about.agencyText}</p>
              <p className="agency__note">{t.about.agencyNote}</p>
            </div>
            <ul className="agency__list">
              {t.about.agencyList.map((item, index) => (
                <li key={item}>
                  <span className="mono">0{index + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            <Link to="/contact" className="btn btn--dark">
              {t.about.agencyCta}
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { ArrowRight } from '../components/Icons'
import { stats } from '../data/products'
import { images } from '../data/images'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

const principles = [
  {
    title: 'Verified before listed',
    text: 'Every supplier passes a plant audit, a certification review and a first-article inspection before a single reference enters the catalogue.',
  },
  {
    title: 'Documented, not claimed',
    text: 'Batch numbers, material certificates and test sheets travel with the goods. If a part cannot be traced, it does not ship.',
  },
  {
    title: 'One accountable desk',
    text: 'Sourcing, freight, customs and warranty sit with one team — so nobody has to explain a delay to three different suppliers.',
  },
]

const timeline = [
  { year: '2004', title: 'Founded in Hamburg', text: 'Two procurement engineers, one bonded warehouse and a single European supplier.' },
  { year: '2009', title: 'First Asian corridor', text: 'Direct relationships established with Japanese and Korean manufacturers.' },
  { year: '2014', title: 'Dubai consolidation hub', text: 'A second hub opens to shorten lead times across the Gulf and East Africa.' },
  { year: '2019', title: 'Workshop programme', text: 'VIN-verified fitment and next-day consumables launched for independent service networks.' },
  { year: '2024', title: 'Shanghai sourcing office', text: 'On-the-ground inspection and first-article testing at source.' },
]

export default function About() {
  usePageTitle('About — Meridian Automotive Import')

  return (
    <>
      <PageHero
        eyebrow="About Meridian"
        title={
          <>
            Import is a
            <br />
            discipline.
          </>
        }
        lead="Since 2004 we have built a procurement house around one idea: a part is only as good as the documentation and the schedule behind it."
        meta={[
          { label: 'Founded', value: 'Hamburg, 2004' },
          { label: 'Team', value: '64 specialists' },
          { label: 'Hubs', value: 'Hamburg · Dubai · Shanghai' },
        ]}
      />

      <section className="about">
        <div className="container">
          <div className="about-intro">
            <Reveal>
              <div className="about-body">
                <p>
                  Meridian began as a two-person procurement desk supplying European
                  workshops with braking and filtration components. The problem was never
                  finding parts — it was trusting them. Certificates were photocopied,
                  batches were mixed, and lead times were a promise nobody could audit.
                </p>
                <p>
                  Two decades later the model has not changed, only the scale. We audit
                  manufacturers, verify certification files and consolidate shipments
                  through our own hubs. What reaches a workshop floor is a part with a
                  documented history and a schedule that holds.
                </p>
                <p>
                  Today we supply fleets, service networks and distributors across 38
                  countries — from single VOR requests to scheduled annual overhaul
                  programmes.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <img src={images.about} alt="Automotive components in a studio setting" loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="container stats-band__grid">
          {stats.map((item) => (
            <div key={item.label} className="stats-band__item">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">How we operate</p>
          <h2 className="title" style={{ marginTop: '1rem', maxWidth: '22ch' }}>
            Three principles, applied without exception.
          </h2>
          <div className="principles">
            {principles.map((principle, index) => (
              <Reveal key={principle.title} className="principle" delay={index * 80}>
                <span className="mono">0{index + 1}</span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </Reveal>
            ))}
          </div>

          <ul className="timeline">
            {timeline.map((entry, index) => (
              <Reveal as="li" key={entry.year} delay={index * 50}>
                <span className="mono">{entry.year}</span>
                <div>
                  <strong>{entry.title}</strong>
                  <span>{entry.text}</span>
                </div>
              </Reveal>
            ))}
          </ul>

          <div style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            <Link to="/contact" className="btn btn--dark">
              Work with our desk
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

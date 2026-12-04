import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { ArrowRight } from '../components/Icons'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

const services = [
  {
    title: 'Import & customs clearance',
    text: 'Bonded warehousing, HS classification and duty optimisation handled in-house across the EU, GCC and APAC corridors.',
  },
  {
    title: 'OEM sourcing',
    text: 'Direct plant relationships, plus equivalent-grade alternatives backed by documented equivalence rather than guesswork.',
  },
  {
    title: 'VIN fitment verification',
    text: 'Every order is checked against the vehicle build data before dispatch — wrong-fitment returns stay below one percent.',
  },
  {
    title: 'Consolidation & kitting',
    text: 'Multi-supplier orders consolidated into scheduled kits: one shipment, one invoice, one customs entry.',
  },
  {
    title: 'Wholesale supply',
    text: 'Stocking programmes, buffer inventory and annual price agreements for distributors and multi-site service networks.',
  },
  {
    title: 'Warranty & returns',
    text: 'Claims processed with the original manufacturer through a single point of contact, with documented outcomes.',
  },
]

const process = [
  { title: 'Brief', text: 'Part number, VIN or a description of the failure. One message is enough to start.' },
  { title: 'Source & verify', text: 'Availability confirmed at the plant, fitment checked, documentation assembled.' },
  { title: 'Consolidate', text: 'Goods routed through the nearest hub and packed for the delivery schedule.' },
  { title: 'Deliver', text: 'Customs cleared and dispatched with tracking, test sheets and certificates attached.' },
]

export default function Services() {
  usePageTitle('Services — Meridian Automotive Import')

  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            From factory
            <br />
            gate to bay.
          </>
        }
        lead="Sourcing, compliance, freight and warranty handled as one operation — with a named specialist accountable for your account."
        meta={[
          { label: 'Response', value: 'Within 1 business day' },
          { label: 'Corridors', value: 'EU · GCC · APAC' },
          { label: 'Claims', value: 'Handled in-house' },
        ]}
      />

      <section className="services">
        <div className="container">
          <div className="svc-list">
            {services.map((service, index) => (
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
              <p className="eyebrow">The process</p>
              <h2 className="title">Four steps, no surprises.</h2>
            </div>
            <Link to="/contact" className="text-link">
              Start a request
              <ArrowRight size={14} />
            </Link>
          </div>
          <div className="process">
            {process.map((step, index) => (
              <Reveal key={step.title} className="process__step" delay={index * 70}>
                <span className="mono">Step 0{index + 1}</span>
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

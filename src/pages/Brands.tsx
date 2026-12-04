import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { brands } from '../data/products'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

export default function Brands() {
  usePageTitle('Brands — Meridian Automotive Import')

  return (
    <>
      <PageHero
        eyebrow="Brands & manufacturers"
        title={
          <>
            Certified
            <br />
            manufacturers.
          </>
        }
        lead="We do not list a brand until we have audited the plant, the certification file and the batch traceability behind it. Seven houses currently hold authorised distribution."
        meta={[
          { label: 'Manufacturers', value: '7 authorised' },
          { label: 'Audits', value: 'Annual, on site' },
          { label: 'Documentation', value: 'IATF · ECE · TÜV' },
        ]}
      />

      <section className="brands">
        <div className="container">
          <div className="brand-grid">
            {brands.map((brand, index) => (
              <Reveal key={brand.name} delay={index * 60} className="brandcard">
                <span className="brandcard__mark">{brand.mark}</span>
                <h3>{brand.name}</h3>
                <div className="brandcard__meta">
                  <span>{brand.country}</span>
                  <span>Since {brand.since}</span>
                  <span>{brand.focus}</span>
                </div>
                <p>{brand.note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

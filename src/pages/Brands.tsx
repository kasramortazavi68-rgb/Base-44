import BrandMark from '../components/BrandMark'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { useCatalog } from '../i18n/content'
import { useCopy } from '../i18n/ui'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

export default function Brands() {
  const t = useCopy()
  usePageTitle(t.brands.pageTitle)

  const { brands } = useCatalog()

  return (
    <>
      <PageHero
        eyebrow={t.brands.eyebrow}
        title={
          <>
            {t.brands.titleA}
            <br />
            {t.brands.titleB}
          </>
        }
        lead={t.brands.lead}
        meta={[
          { label: t.brands.metaExclusive, value: 'VERTEX PART' },
          { label: t.brands.metaOrigin, value: t.brands.metaOriginValue },
          { label: t.brands.metaWarranty, value: t.brands.metaWarrantyValue },
        ]}
      />

      <section className="brands">
        <div className="container">
          <div className="brand-grid">
            {brands.map((brand, index) => (
              <Reveal key={brand.name} delay={Math.min(index, 9) * 60} className="brandcard">
                <BrandMark name={brand.name} logo={brand.logo} />
                <h3>{brand.name}</h3>
                {brand.exclusive && <span className="brandcard__badge mono">{t.brands.exclusive}</span>}
                <div className="brandcard__meta">
                  {brand.country !== '—' && <span>{brand.country}</span>}
                  {brand.since !== '—' && (
                    <span>
                      {t.brands.since} {brand.since}
                    </span>
                  )}
                  <span>{brand.focus}</span>
                </div>
                <p>{brand.note}</p>
              </Reveal>
            ))}
          </div>

          <div className="brands-note">
            <p className="eyebrow">{t.brands.noteEyebrow}</p>
            <h2 className="title brands-note__title">{t.brands.noteTitle}</h2>
            <p className="brands-note__text">{t.brands.noteText}</p>
          </div>
        </div>
      </section>
    </>
  )
}

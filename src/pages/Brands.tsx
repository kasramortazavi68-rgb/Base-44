import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { brands } from '../data/products'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

export default function Brands() {
  usePageTitle('برندها — واردات قطعات خودرو مریدیان')

  return (
    <>
      <PageHero
        eyebrow="برندها و سازندگان"
        title={
          <>
            سازندگان
            <br />
            معتبر.
          </>
        }
        lead="هیچ برندی پیش از بازرسی کارخانه، پرونده استانداردها و قابلیت ردیابی بچ‌ها در فهرست ما قرار نمی‌گیرد. در حال حاضر هفت خانه تولیدی نمایندگی رسمی دارند."
        meta={[
          { label: 'سازندگان', value: '7 نمایندگی رسمی' },
          { label: 'بازرسی', value: 'سالانه، در محل' },
          { label: 'مستندات', value: 'IATF · ECE · TÜV' },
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
                  <span>از سال {brand.since}</span>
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

import BrandMark from '../components/BrandMark'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { brands } from '../data/products'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

export default function Brands() {
  usePageTitle('برندها — بازرگانی طزری')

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
        lead="نماینده انحصاری VERTEX PART در ایران هستیم و قطعات خودروهای چینی و مونتاژی را با گارانتی و وارانتی از سازندگان معتبر تأمین می‌کنیم."
        meta={[
          { label: 'نمایندگی انحصاری', value: 'VERTEX PART' },
          { label: 'منشأ واردات', value: 'چین' },
          { label: 'گارانتی', value: 'کلیه محصولات' },
        ]}
      />

      <section className="brands">
        <div className="container">
          <div className="brand-grid">
            {brands.map((brand, index) => (
              <Reveal key={brand.name} delay={index * 60} className="brandcard">
                <BrandMark name={brand.name} logo={brand.logo} />
                <h3>{brand.name}</h3>
                {brand.exclusive && <span className="brandcard__badge mono">نمایندگی انحصاری</span>}
                <div className="brandcard__meta">
                  <span>{brand.country}</span>
                  {brand.since !== '—' && <span>از سال {brand.since}</span>}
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

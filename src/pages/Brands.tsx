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
                  {brand.country !== '—' && <span>{brand.country}</span>}
                  {brand.since !== '—' && <span>از سال {brand.since}</span>}
                  <span>{brand.focus}</span>
                </div>
                <p>{brand.note}</p>
              </Reveal>
            ))}
          </div>

          <div className="brands-note">
            <p className="eyebrow">قطعات مصرفی</p>
            <h2 className="title brands-note__title">قطعاتی که زودتر از همه فرسوده می‌شوند.</h2>
            <p className="brands-note__text">
              لنت و دیسک، واشر و کاسکت، رینگ و یاتاقان، بلبرینگ و هرزگرد — همان اقلامی که در
              چرخه کار خودرو اول از همه تمام می‌شوند و بیشترین توقف را می‌سازند. این خط برندها
              دقیقاً برای همین قطعات انتخاب شده و همیشه موجودی انبار دارد.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

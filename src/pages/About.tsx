import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { ArrowRight } from '../components/Icons'
import { stats } from '../data/products'
import { coverage } from '../data/site'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

const timeline = [
  {
    year: '۱۳۵۳',
    title: 'آغاز در راسته واردات',
    text: 'حاج فتح‌الله طزری واردات و پخش لوازم یدکی از ژاپن و تایوان را آغاز کرد؛ این مجموعه نخستین واردکننده اجناس تایوانی در بازار ایران است.',
  },
  {
    year: '۱۳۷۴',
    title: 'ادامه با نسل دوم',
    text: 'امیر، ناصر و منصور طزری کار را ادامه دادند و شبکه توزیع مجموعه را در سراسر کشور گسترش دادند.',
  },
  {
    year: 'امروز',
    title: 'چهار شعبه، چهل نماینده',
    text: 'شعب مجموعه در بازار تهران به چهار شعبه رسیده و ۴۰ نماینده فروش در تمام استان‌ها کالا را توزیع می‌کنند.',
  },
]

export default function About() {
  usePageTitle('درباره ما — بازرگانی طزری')

  return (
    <>
      <PageHero
        eyebrow="درباره طزری"
        title={
          <>
            از یک راسته،
            <br />
            تا چهار شعبه.
          </>
        }
        lead="فعالیت بازرگانی طزری از سال ۱۳۵۳ در راسته واردات و پخش لوازم یدکی آغاز شد؛ امروز واردکننده قطعات خودروهای چینی و مونتاژی با چهار شعبه در بازار تهران هستیم."
        meta={[
          { label: 'آغاز فعالیت', value: '۱۳۵۳' },
          { label: 'شعبه', value: '۴ در بازار تهران' },
          { label: 'نماینده فروش', value: '۴۰ در سراسر کشور' },
        ]}
      />

      <section className="about">
        <div className="container">
          <div className="about-intro">
            <Reveal>
              <div className="about-body">
                <p>
                  فعالیت این مجموعه از سال ۱۳۵۳ به وسیله حاج فتح‌الله طزری در راسته
                  واردات و پخش لوازم یدکی آغاز شد؛ ابتدا با واردات قطعات از ژاپن و
                  تایوان به ایران. بازرگانی طزری نخستین واردکننده اجناس تایوانی در
                  بازار ایران است.
                </p>
                <p>
                  از سال ۱۳۷۴ فرزندان او — امیر، ناصر و منصور طزری — این مسیر را
                  ادامه دادند و در همین دوره تعداد شعب مجموعه در بازار تهران به چهار
                  شعبه افزایش پیدا کرد.
                </p>
                <p>
                  امروز تمرکز ما واردات قطعات خودروهای چینی و مونتاژی است: مزدا، کارا،
                  کاپرا، وینگل، پیکاپ، ماکسیما، فیدلیتی، دیگنیتی، ریسپکت، لاماری و
                  کلوت. نخستین واردکننده قطعات فیدلیتی و دیگنیتی در بازار ایران
                  هستیم و نمایندگی انحصاری VERTEX PART را در ایران داریم.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <figure className="brand-crest">
                <img src="/brand/tazari-crest-gold.png" alt="نشان بازرگانی طزری" loading="lazy" />
                <figcaption className="mono">نشان بازرگانی طزری · از ۱۳۵۳</figcaption>
              </figure>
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
          <p className="eyebrow">تاریخچه</p>
          <h2 className="title" style={{ marginTop: '1rem', maxWidth: '20ch' }}>
            سه نسل،
            <br />
            یک راسته.
          </h2>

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
        </div>
      </section>

      <section className="section section--warm">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">پوشش خودرویی</p>
              <h2 className="title">
                قطعات برای خودروهای
                <br />
                چینی و مونتاژی.
              </h2>
            </div>
            <p className="gallery__note">
              نخستین واردکننده قطعات فیدلیتی و دیگنیتی در بازار ایران — با تأمین
              مستقیم از چین.
            </p>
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
              <p className="eyebrow">نمایندگی انحصاری در ایران</p>
              <div className="agency__marks">
                <img src="/brand/tazari-trading.jpg" alt="لوگوی بازرگانی طزری" loading="lazy" />
                <img src="/brand/tazari-crest.jpg" alt="نشان بازرگانی طزری" loading="lazy" />
              </div>
              <h2 className="title agency__title">VERTEX PART</h2>
              <p>
                نماینده انحصاری VERTEX PART در ایران؛ شامل مجموعه کامل لنت‌های ترمز و
                فن‌های کلاچ برای انواع خودروهای چینی و مونتاژی.
              </p>
              <p className="agency__note">
                کلیه محصولات این برندها با گارانتی و وارانتی ارائه می‌شوند.
              </p>
            </div>
            <ul className="agency__list">
              <li>
                <span className="mono">01</span>
                مجموعه کامل لنت‌های ترمز
              </li>
              <li>
                <span className="mono">02</span>
                فن‌های کلاچ انواع خودرو
              </li>
              <li>
                <span className="mono">03</span>
                گارانتی و وارانتی محصولات
              </li>
            </ul>
          </div>

          <div style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            <Link to="/contact" className="btn btn--dark">
              همکاری با میز تأمین
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

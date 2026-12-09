import { Link } from 'react-router-dom'
import VinSearch from '../components/VinSearch'
import Reveal from '../components/Reveal'
import ProductCard from '../components/ProductCard'
import PartFigure from '../components/PartFigure'
import GlobalPulse from '../components/GlobalPulse'
import HeroVideo from '../components/HeroVideo'
import { ArrowRight, Clock, Package, Shield, Truck } from '../components/Icons'
import { categories, featuredProducts, products } from '../data/products'
import { company } from '../data/site'
import { images } from '../data/images'
import './home.css'

const features = [
  { icon: <Package />, title: '12,000+ مرجع کالا', note: 'موجود در سه هاب تجمیع' },
  { icon: <Clock />, title: 'پشتیبانی تخصصی 24/7', note: 'تأمین فنی، نه مرکز تماس' },
  { icon: <Truck />, title: 'ارسال در 24 ساعت', note: 'برای همه اقلام موجود، در سراسر کشور' },
  { icon: <Shield />, title: 'اصلی و مشابه', note: 'قابلیت ردیابی کامل هر محموله' },
]

const segments = [
  {
    title: 'برای ناوگان‌ها',
    text: 'کیت‌های سرویس دوره‌ای، صورت‌حساب تجمیعی و اولویت‌بندی VOR برای ناوگان‌های چندبرندی.',
    meta: 'کمترین توقف',
  },
  {
    title: 'برای تعمیرگاه‌ها',
    text: 'اقلام مصرفی روز بعد، اطلاعات فنی نصب و برنامه تعویض قطعه فرسوده که چرخه کارگاه را حفظ می‌کند.',
    meta: 'تأمین قابل پیش‌بینی',
  },
  {
    title: 'برای مالکان شخصی',
    text: 'تطابق قطعه پیش از ارسال با VIN بررسی می‌شود — قطعات اصلی و معادل با منشأ مستند.',
    meta: 'تطابق دقیق',
  },
]

export default function Home() {
  const secondary = featuredProducts.filter((product) => product.slug !== featuredProducts[0]?.slug)
  const rest = products.filter((product) => !product.featured).slice(0, 2)

  return (
    <>
      <HeroVideo>
        <div className="hero__inner container">
          <div className="hero__top">
            <p className="eyebrow">از ۱۳۵۳ · واردات از چین · بازار تهران</p>
          </div>

          <div className="hero__main">
            <h1 className="hero__title">
              <span>قطعه درست،</span>
              <span className="hero__title-indent">در زمان درست.</span>
            </h1>

            <div className="hero__aside">
              <p className="hero__lead">
                قطعات اصلی و تجهیزات خودرو، واردشده از چین — برای مشتریان خرد،
                تعمیرگاه‌ها، توزیع‌کنندگان و خریداران عمده.
              </p>
              <div className="hero__actions">
                <Link to="/catalog" className="btn btn--solid">
                  مشاهده کاتالوگ
                  <ArrowRight />
                </Link>
                <Link to="/contact" className="btn btn--ghost">
                  درخواست استعلام
                </Link>
              </div>
            </div>
          </div>

          <div className="hero__foot">
            <ul className="hero__facts">
              <li>
                <strong>۱۳۵۳</strong>
                <span className="mono">سال آغاز</span>
              </li>
              <li>
                <strong>۴</strong>
                <span className="mono">شعبه</span>
              </li>
              <li>
                <strong>۴۰</strong>
                <span className="mono">نماینده فروش</span>
              </li>
            </ul>
            <span className="hero__scroll mono">
              اسکرول
              <i aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="hero__rail" aria-hidden="true">
          <span>اعتماد صنعت، در مسیر حرکت</span>
          <i />
          <span>پیشران اقتصاد</span>
        </div>
      </HeroVideo>

      {/* Everything below the hero continues the same dark film. */}
      <div className="home-film">
      <div className="container">
        <VinSearch />
      </div>

      <section className="section categories" id="categories">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">دسته‌بندی‌های اصلی</p>
              <h2 className="title categories__title">
                بر پایه آنچه
                <br />
                زودتر از کار می‌افتد.
              </h2>
            </div>
            <Link to="/catalog" className="text-link">
              مشاهده کاتالوگ
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="cat-grid">
            {categories.slice(0, 3).map((category, index) => (
              <Reveal key={category.slug} delay={index * 100}>
                <Link to={`/catalog?category=${category.slug}`} className="catcard">
                  <div className="catcard__media">
                    <PartFigure
                      kind={category.figure}
                      label={category.name}
                      index={`${category.count} REFS`}
                    />
                    <span className="catcard__count mono">{category.count} مرجع</span>
                  </div>
                  <div className="catcard__body">
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                    <span className="catcard__arrow" aria-hidden="true">
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="strip" aria-label="استانداردهای خدمات">
        <div className="container strip__grid">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 80} className="strip__item">
              <span className="strip__icon">{feature.icon}</span>
              <div>
                <strong>{feature.title}</strong>
                <span>{feature.note}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section gallery">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">گالری مهندسی</p>
              <h2 className="title">
                قطعاتی که
                <br />
                با نام مشخص می‌شوند.
              </h2>
            </div>
            <p className="gallery__note">
              هر مرجع پیش از ورود به کاتالوگ مستند می‌شود — متریال، تلرانس، استاندارد
              و منشأ.
            </p>
          </div>

          <div className="gallery__grid">
            {featuredProducts[0] && (
              <Reveal className="gallery__wide">
                <ProductCard product={featuredProducts[0]} wide />
              </Reveal>
            )}
            {[...secondary, ...rest].slice(0, 2).map((product, index) => (
              <Reveal key={product.slug} delay={100 + index * 80}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>

          <div className="gallery__foot">
            <Link to="/catalog" className="btn btn--dark">
              مشاهده کاتالوگ کامل
              <ArrowRight />
            </Link>
            <span className="mono gallery__foot-note">
              {products.length} مرجع منتشرشده · بیش از 12,000 قلم قابل تأمین
            </span>
          </div>
        </div>
      </section>

      <section className="section section--warm solutions">
        <div className="container solutions__inner">
          <div className="solutions__content">
            <p className="eyebrow">برای هر نوع کسب‌وکار</p>
            <h2 className="title solutions__title">
              یک صنعت.
              <br />
              کارهای متفاوت.
              <br />
              یک شریک.
            </h2>
            <ul className="solutions__list">
              {segments.map((segment, index) => (
                <Reveal key={segment.title} as="li" delay={index * 90}>
                  <span className="solutions__index mono">0{index + 1}</span>
                  <div>
                    <div className="solutions__row">
                      <h3>{segment.title}</h3>
                      <span className="mono">{segment.meta}</span>
                    </div>
                    <p>{segment.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="solutions__media">
            <video
              className="solutions__video"
              src="/video/import-china-iran.mp4"
              poster={images.workshop}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="فرایند بارگیری و حمل قطعات خودرو از چین به ایران"
            />
            <div className="solutions__caption">
              <span className="mono">یادداشت میدانی</span>
              <p>
                از بارگیری در گوانگژو تا ترخیص در گمرک؛ مسیر حمل و نقل و واردات تجهیزات و
                قطعات خودرو از چین به ایران.
              </p>
            </div>
          </div>
        </div>
      </section>

      <GlobalPulse />

      <section className="cta-band">
        <div className="cta-band__media">
          <img src={images.fleet} alt="" aria-hidden="true" loading="lazy" />
        </div>
        <div className="cta-band__scrim" aria-hidden="true" />
        <div className="container cta-band__inner">
          <div>
            <p className="eyebrow">میز تأمین</p>
            <h2 className="display cta-band__title">
              قطعه لازم دارید
              <br />
              بدون توقف کار؟
            </h2>
          </div>
          <div className="cta-band__aside">
            <p>
              شماره قطعه یا VIN را بفرستید. تطابق، موجودی و هزینه ارسال را معمولاً در
              یک روز کاری تأیید می‌کنیم.
            </p>
            <div className="cta-band__actions">
              <Link to="/contact" className="btn btn--solid">
                شروع درخواست
                <ArrowRight />
              </Link>
              <a href={company.phoneHref} className="btn btn--ghost">
                {company.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  )
}

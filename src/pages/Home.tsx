import { Link } from 'react-router-dom'
import VinSearch from '../components/VinSearch'
import Reveal from '../components/Reveal'
import ProductCard from '../components/ProductCard'
import PartFigure from '../components/PartFigure'
import GlobalPulse from '../components/GlobalPulse'
import HeroVideo from '../components/HeroVideo'
import BrandMarquee from '../components/BrandMarquee'
import { ArrowRight, Clock, Package, Shield, Truck } from '../components/Icons'
import { images } from '../data/images'
import { useCatalog, useSite } from '../i18n/content'
import { useCopy } from '../i18n/ui'
import { usePageTitle } from '../lib/usePageTitle'
import './home.css'

const featureIcons = [<Package />, <Clock />, <Truck />, <Shield />]

export default function Home() {
  const t = useCopy()
  usePageTitle(t.home.pageTitle)
  const { company } = useSite()
  const { categories, featured, products } = useCatalog()

  const secondary = featured.filter((product) => product.slug !== featured[0]?.slug)
  const rest = products.filter((product) => !product.featured).slice(0, 2)

  return (
    <>
      <HeroVideo>
        <div className="hero__inner container">
          <div className="hero__top">
            <p className="eyebrow">{t.home.heroEyebrow}</p>
          </div>

          <div className="hero__main">
            <h1 className="hero__title">
              <span>{t.home.heroTitleA}</span>
              <span className="hero__title-indent">{t.home.heroTitleB}</span>
            </h1>

            <div className="hero__aside">
              <p className="hero__lead">{t.home.heroLead}</p>
              <div className="hero__actions">
                <Link to="/catalog" className="btn btn--solid">
                  {t.common.viewCatalog}
                  <ArrowRight />
                </Link>
                <Link to="/contact" className="btn btn--ghost">
                  {t.common.startInquiry}
                </Link>
              </div>
            </div>
          </div>

          <div className="hero__foot">
            <ul className="hero__facts">
              <li>
                <strong>{t.home.factStartValue}</strong>
                <span className="mono">{t.home.factStart}</span>
              </li>
              <li>
                <strong>{t.home.factBranchesValue}</strong>
                <span className="mono">{t.home.factBranches}</span>
              </li>
              <li>
                <strong>{t.home.factAgentsValue}</strong>
                <span className="mono">{t.home.factAgents}</span>
              </li>
            </ul>
            <span className="hero__scroll mono">
              {t.home.scroll}
              <i aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="hero__rail" aria-hidden="true">
          <span>{t.home.railA}</span>
          <i />
          <span>{t.home.railB}</span>
        </div>
      </HeroVideo>

      {/* Everything below the hero continues the same dark film. */}
      <div className="home-film">
      <div className="container">
        <VinSearch />
      </div>

      <section className="section categories" id="categories">
        <BrandMarquee />
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">{t.home.categoriesEyebrow}</p>
              <h2 className="title categories__title">
                {t.home.categoriesTitleA}
                <br />
                {t.home.categoriesTitleB}
              </h2>
            </div>
            <Link to="/catalog" className="text-link">
              {t.common.viewCatalog}
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="cat-grid">
            {categories.slice(0, 3).map((category, index) => (
              <Reveal key={category.slug} delay={index * 100}>
                <Link to={`/catalog?category=${category.slug}`} className="catcard">
                  <div className="catcard__media">
                    {category.image ? (
                      <img
                        className="catcard__photo"
                        src={category.image}
                        alt={category.name}
                        loading="lazy"
                      />
                    ) : (
                      <PartFigure
                        kind={category.figure}
                        label={category.name}
                        index={`${category.count} REFS`}
                      />
                    )}
                    <span className="catcard__count mono">
                      {category.count} {t.common.refs}
                    </span>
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

      <section className="strip" aria-label={t.home.stripLabel}>
        <div className="container strip__grid">
          {t.home.features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 80} className="strip__item">
              <span className="strip__icon">{featureIcons[index]}</span>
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
              <p className="eyebrow">{t.home.galleryEyebrow}</p>
              <h2 className="title">
                {t.home.galleryTitleA}
                <br />
                {t.home.galleryTitleB}
              </h2>
            </div>
            <p className="gallery__note">{t.home.galleryNote}</p>
          </div>

          <div className="gallery__grid">
            {featured[0] && (
              <Reveal className="gallery__wide">
                <ProductCard product={featured[0]} wide />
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
              {t.home.galleryFoot}
              <ArrowRight />
            </Link>
            <span className="mono gallery__foot-note">
              {products.length} {t.common.publishedRefs}
            </span>
          </div>
        </div>
      </section>

      <section className="section section--warm solutions">
        <div className="container solutions__inner">
          <div className="solutions__content">
            <p className="eyebrow">{t.home.solutionsEyebrow}</p>
            <h2 className="title solutions__title">
              {t.home.solutionsTitleA}
              <br />
              {t.home.solutionsTitleB}
              <br />
              {t.home.solutionsTitleC}
            </h2>
            <ul className="solutions__list">
              {t.home.segments.map((segment, index) => (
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
              aria-label={t.home.videoLabel}
            />
            <div className="solutions__caption">
              <span className="mono">{t.home.captionLabel}</span>
              <p>{t.home.captionText}</p>
            </div>
          </div>
        </div>
      </section>

      <GlobalPulse />

      <section className="cta-band">
        <div className="cta-band__media">
          <img className="cta-band__car cta-band__car--a" src="/cars/lamari.jpg" alt="" aria-hidden="true" />
          <img className="cta-band__car cta-band__car--b" src="/cars/dignity.jpg" alt="" aria-hidden="true" />
        </div>
        <div className="cta-band__scrim" aria-hidden="true" />
        <div className="container cta-band__inner">
          <div>
            <p className="eyebrow">{t.common.supplyDesk}</p>
            <h2 className="display cta-band__title">
              {t.home.ctaTitleA}
              <br />
              {t.home.ctaTitleB}
            </h2>
          </div>
          <div className="cta-band__aside">
            <p>{t.home.ctaText}</p>
            <div className="cta-band__actions">
              <Link to="/contact" className="btn btn--solid">
                {t.common.startRequest}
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

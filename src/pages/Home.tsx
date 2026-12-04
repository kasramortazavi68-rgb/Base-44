import { Link } from 'react-router-dom'
import VinSearch from '../components/VinSearch'
import Reveal from '../components/Reveal'
import ProductCard from '../components/ProductCard'
import PartFigure from '../components/PartFigure'
import GlobalPulse from '../components/GlobalPulse'
import { ArrowRight, Clock, Package, Shield, Truck } from '../components/Icons'
import { categories, featuredProducts, products } from '../data/products'
import { images } from '../data/images'
import './home.css'

const features = [
  { icon: <Package />, title: '12,000+ references', note: 'Stocked across three consolidation hubs' },
  { icon: <Clock />, title: '24/7 specialist desk', note: 'Technical procurement, not a call centre' },
  { icon: <Truck />, title: 'Dispatch in 24 hours', note: 'On every stocked line, worldwide' },
  { icon: <Shield />, title: 'OEM & aftermarket', note: 'Full traceability on every consignment' },
]

const segments = [
  {
    title: 'For fleets',
    text: 'Scheduled overhaul kits, consolidated invoicing and VOR priority handling across mixed-brand fleets.',
    meta: 'Minimum downtime',
  },
  {
    title: 'For workshops',
    text: 'Next-day consumables, technical fitment data and a core exchange programme that keeps bays turning.',
    meta: 'Predictable supply',
  },
  {
    title: 'For private owners',
    text: 'Fitment verified against the VIN before dispatch — original and equivalent parts with documented origin.',
    meta: 'Exact fitment',
  },
]

export default function Home() {
  const secondary = featuredProducts.filter((product) => product.slug !== featuredProducts[0]?.slug)
  const rest = products.filter((product) => !product.featured).slice(0, 2)

  return (
    <>
      <section className="hero">
        <div className="hero__media">
          <img src={images.hero} alt="" aria-hidden="true" />
        </div>
        <div className="hero__scrim" aria-hidden="true" />

        <div className="hero__inner container">
          <div className="hero__top">
            <p className="eyebrow">Est. 2004 · Hamburg · Worldwide supply</p>
          </div>

          <div className="hero__main">
            <h1 className="hero__title">
              <span>Precision</span>
              <span className="hero__title-indent">imported.</span>
            </h1>

            <div className="hero__aside">
              <p className="hero__lead">
                Engineered components for the people who keep vehicles moving.
                Sourced from certified manufacturers, delivered without interruption.
              </p>
              <div className="hero__actions">
                <Link to="/catalog" className="btn btn--solid">
                  Browse the catalogue
                  <ArrowRight />
                </Link>
                <Link to="/contact" className="btn btn--ghost">
                  Request a quote
                </Link>
              </div>
            </div>
          </div>

          <div className="hero__foot">
            <ul className="hero__facts">
              <li>
                <strong>12,000+</strong>
                <span className="mono">references</span>
              </li>
              <li>
                <strong>38</strong>
                <span className="mono">countries</span>
              </li>
              <li>
                <strong>24 h</strong>
                <span className="mono">dispatch</span>
              </li>
            </ul>
            <span className="hero__scroll mono">
              Scroll
              <i aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="hero__rail" aria-hidden="true">
          <span>Trusted people move big things</span>
          <i />
          <span>Driving the economy forward</span>
        </div>
      </section>

      <div className="container">
        <VinSearch />
      </div>

      <section className="section categories" id="categories">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Principal categories</p>
              <h2 className="title categories__title">
                Built around what
                <br />
                fails first.
              </h2>
            </div>
            <Link to="/catalog" className="text-link">
              Explore the catalogue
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
                    <span className="catcard__count mono">{category.count} refs</span>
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

      <section className="strip" aria-label="Service standards">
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
              <p className="eyebrow">Engineering gallery</p>
              <h2 className="title">
                Components worth
                <br />
                specifying by name.
              </h2>
            </div>
            <p className="gallery__note">
              Every reference is documented — material, tolerance, certification and
              origin — before it enters the catalogue.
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
              View the full catalogue
              <ArrowRight />
            </Link>
            <span className="mono gallery__foot-note">
              {products.length} references published · 12,000+ available on request
            </span>
          </div>
        </div>
      </section>

      <section className="section section--warm solutions">
        <div className="container solutions__inner">
          <div className="solutions__content">
            <p className="eyebrow">Built for every operation</p>
            <h2 className="title solutions__title">
              One industry.
              <br />
              Different tasks.
              <br />
              One partner.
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
            <img src={images.workshop} alt="Technician working on a commercial vehicle" loading="lazy" />
            <div className="solutions__caption">
              <span className="mono">Field note</span>
              <p>VOR handling on a 14-vehicle municipal fleet, resolved in 36 hours.</p>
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
            <p className="eyebrow">Procurement desk</p>
            <h2 className="display cta-band__title">
              Need a part
              <br />
              without downtime?
            </h2>
          </div>
          <div className="cta-band__aside">
            <p>
              Send the part number or VIN. We confirm fitment, availability and freight
              — usually within one business day.
            </p>
            <div className="cta-band__actions">
              <Link to="/contact" className="btn btn--solid">
                Start a request
                <ArrowRight />
              </Link>
              <a href="tel:+494020004488" className="btn btn--ghost">
                +49 40 2000 4488
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

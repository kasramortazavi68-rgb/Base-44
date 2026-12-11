import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { ArrowRight, Check, Phone } from '../components/Icons'
import PartFigure from '../components/PartFigure'
import { useCatalog, useSite } from '../i18n/content'
import { useCopy } from '../i18n/ui'
import { usePageTitle } from '../lib/usePageTitle'
import NotFound from './NotFound'
import './pages.css'

export default function ProductDetail() {
  const { slug } = useParams()
  const { products, getProduct, getCategory } = useCatalog()
  const { company } = useSite()
  const t = useCopy()
  const product = slug ? getProduct(slug) : undefined
  usePageTitle(product ? `${product.name} — ${t.common.company}` : t.product.notFoundTitle)

  if (!product) return <NotFound />

  const category = getCategory(product.category)
  const related = products
    .filter((item) => item.slug !== product.slug)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 3)

  return (
    <>
      <div className="pdp__top">
        <div className="container">
          <nav className="breadcrumb" aria-label={t.product.breadcrumb}>
            <Link to="/">{t.nav.home}</Link>
            <span aria-hidden="true">/</span>
            <Link to="/catalog">{t.nav.catalog}</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/catalog?category=${product.category}`}>{category?.short}</Link>
            {product.oem && (
              <>
                <span aria-hidden="true">/</span>
                <span>{product.oem}</span>
              </>
            )}
          </nav>
        </div>
      </div>

      <section className="pdp">
        <div className="container">
          <div className="pdp__grid">
            <div className="pdp__media">
              <div className="pdp__plate">
                {product.image ? (
                  <img className="pdp__photo" src={product.image} alt={product.name} />
                ) : (
                  <PartFigure kind={product.figure} label={product.name} index={product.oem} />
                )}
              </div>
              <div className="pdp__media-meta">
                {product.oem && <span>{product.oem}</span>}
                <span>
                  {t.product.studioRef} · {product.origin}
                </span>
              </div>
            </div>

            <div className="pdp__info">
              <div className="pdp__meta">
                <span>{product.brand}</span>
                <i aria-hidden="true" />
                <span>{product.origin}</span>
                <i aria-hidden="true" />
                <span>{category?.name}</span>
              </div>

              <h1 className="pdp__title">{product.name}</h1>
              <p className="pdp__sub">{product.subtitle}</p>

              <div className="pdp__badges">
                <span className="badge badge--stock">
                  <Check size={12} />
                  {product.stock}
                </span>
                <span className="badge">{product.leadTime}</span>
                <span className="badge">{t.common.originTracked}</span>
              </div>

              <p className="pdp__summary">{product.summary}</p>

              <div className="pdp__actions">
                <Link
                  to={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="btn btn--inquiry"
                >
                  {t.common.addToInquiry}
                  <ArrowRight />
                </Link>
                <a href={company.phoneHref} className="btn btn--outline">
                  <Phone size={15} />
                  {t.common.contactDesk}
                </a>
              </div>

              <section className="pdp__section">
                <h2>{t.product.specs}</h2>
                <dl className="specs">
                  {product.specs.map((spec) => (
                    <div key={spec.label}>
                      <dt>{spec.label}</dt>
                      <dd>{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className="pdp__section">
                <h2>{t.product.compat}</h2>
                <table className="compat">
                  <thead>
                    <tr>
                      <th scope="col">{t.product.compatModel}</th>
                      <th scope="col">{t.product.compatYears}</th>
                      <th scope="col">{t.product.compatNotes}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.compatibility.map((row) => (
                      <tr key={row.model}>
                        <td>{row.model}</td>
                        <td>{row.years}</td>
                        <td>{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>

              <section className="pdp__section">
                <h2>{t.product.cert}</h2>
                <ul className="feature-list">
                  {product.features.map((feature) => (
                    <li key={feature}>
                      <Check size={14} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </section>

      <section className="related">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">{t.product.relatedEyebrow}</p>
              <h2 className="title">{t.product.relatedTitle}</h2>
            </div>
            <Link to="/catalog" className="text-link">
              {t.common.allProducts}
              <ArrowRight size={14} />
            </Link>
          </div>
          <div className="related__grid">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 80}>
                <ProductCard product={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

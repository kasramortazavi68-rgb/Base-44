import { Link } from 'react-router-dom'
import Logo from './Logo'
import { ArrowRight, ArrowUp, Mail, Phone, Pin } from './Icons'
import { useCatalog, useSite } from '../i18n/content'
import { useCopy } from '../i18n/ui'
import './footer.css'

const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

export default function Footer() {
  const t = useCopy()
  const { company } = useSite()
  const { categories } = useCatalog()

  return (
    <footer className="footer">
      <div className="footer__top container">
        <div className="footer__brand">
          <Logo large />
          <p>{t.footer.intro}</p>
          <Link to="/contact" className="btn btn--solid footer__cta">
            {t.footer.cta}
            <ArrowRight />
          </Link>
        </div>

        <div className="footer__cols">
          <div className="footer__col">
            <h4>{t.footer.catalogCol}</h4>
            <ul>
              {categories.slice(0, 5).map((category) => (
                <li key={category.slug}>
                  <Link to={`/catalog?category=${category.slug}`}>{category.name}</Link>
                </li>
              ))}
              <li>
                <Link to="/catalog">{t.common.allProducts}</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>{t.footer.companyCol}</h4>
            <ul>
              <li>
                <Link to="/about">{t.nav.about}</Link>
              </li>
              <li>
                <Link to="/services">{t.nav.services}</Link>
              </li>
              <li>
                <Link to="/brands">{t.nav.brands}</Link>
              </li>
              <li>
                <Link to="/contact">{t.nav.contact}</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>{t.footer.deskCol}</h4>
            <ul className="footer__contact">
              <li>
                <a href={company.phoneHref}>
                  <Phone size={14} />
                  {company.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`}>
                  <Mail size={14} />
                  {company.email}
                </a>
              </li>
              <li>
                <span>
                  <Pin size={14} />
                  {company.address}
                </span>
              </li>
              <li>
                <span className="mono footer__hours">{company.hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-signoff">
        <div className="footer-signoff__word" aria-hidden="true">
          TAZARI BROTHERS
        </div>
        <div className="footer-signoff__overlay container">
          <div className="footer-signoff__meta">
            <span className="mono">{t.footer.signoffMeta}</span>
            <p>{t.footer.signoffText}</p>
          </div>
          <button type="button" className="dial" onClick={scrollTop} aria-label={t.footer.toTop}>
            <span className="dial__ring" aria-hidden="true" />
            <ArrowUp size={15} />
            <span className="mono">{t.footer.top}</span>
          </button>
        </div>
      </div>

      <div className="footer__legal container">
        <span>
          © 2026 {company.legal}. {t.footer.rights}
        </span>
        <div className="footer__legal-links">
          <Link to="/contact">{t.footer.privacy}</Link>
          <Link to="/contact">{t.footer.terms}</Link>
          <Link to="/contact">{t.footer.companyInfo}</Link>
        </div>
      </div>
    </footer>
  )
}

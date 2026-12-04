import { Link } from 'react-router-dom'
import Logo from './Logo'
import { ArrowRight, ArrowUp, Mail, Phone, Pin } from './Icons'
import { categories } from '../data/products'
import { company } from '../data/site'
import './footer.css'

const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top container">
        <div className="footer__brand">
          <Logo large />
          <p>
            International import, sourcing and distribution of automotive parts,
            accessories and workshop equipment for professional buyers.
          </p>
          <Link to="/contact" className="btn btn--solid footer__cta">
            Start a procurement request
            <ArrowRight />
          </Link>
        </div>

        <div className="footer__cols">
          <div className="footer__col">
            <h4>Catalogue</h4>
            <ul>
              {categories.slice(0, 5).map((category) => (
                <li key={category.slug}>
                  <Link to={`/catalog?category=${category.slug}`}>{category.name}</Link>
                </li>
              ))}
              <li>
                <Link to="/catalog">All products</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Company</h4>
            <ul>
              <li>
                <Link to="/about">About us</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/brands">Brands</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Procurement desk</h4>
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
          MERIDIAN
        </div>
        <div className="footer-signoff__overlay container">
          <div className="footer-signoff__meta">
            <span className="mono">Movement continues.</span>
            <p>
              Sourcing, import and delivery of engineered components — from certified
              manufacturers to your workshop floor.
            </p>
          </div>
          <button type="button" className="dial" onClick={scrollTop} aria-label="Back to top">
            <span className="dial__ring" aria-hidden="true" />
            <ArrowUp size={15} />
            <span className="mono">Top</span>
          </button>
        </div>
      </div>

      <div className="footer__legal container">
        <span>© 2026 {company.legal}. All rights reserved.</span>
        <div className="footer__legal-links">
          <Link to="/contact">Privacy</Link>
          <Link to="/contact">Terms</Link>
          <Link to="/contact">Imprint</Link>
        </div>
      </div>
    </footer>
  )
}

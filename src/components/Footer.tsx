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
            بازرگانی طزری از سال ۱۳۵۳ در واردات و پخش لوازم یدکی خودرو فعال است؛ امروز
            واردکننده قطعات خودروهای چینی و مونتاژی با چهار شعبه در بازار تهران.
          </p>
          <Link to="/contact" className="btn btn--solid footer__cta">
            شروع درخواست تأمین
            <ArrowRight />
          </Link>
        </div>

        <div className="footer__cols">
          <div className="footer__col">
            <h4>کاتالوگ</h4>
            <ul>
              {categories.slice(0, 5).map((category) => (
                <li key={category.slug}>
                  <Link to={`/catalog?category=${category.slug}`}>{category.name}</Link>
                </li>
              ))}
              <li>
                <Link to="/catalog">همه محصولات</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>شرکت</h4>
            <ul>
              <li>
                <Link to="/about">درباره ما</Link>
              </li>
              <li>
                <Link to="/services">خدمات</Link>
              </li>
              <li>
                <Link to="/brands">برندها</Link>
              </li>
              <li>
                <Link to="/contact">تماس</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>میز تأمین</h4>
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
          TAZARI
        </div>
        <div className="footer-signoff__overlay container">
          <div className="footer-signoff__meta">
            <span className="mono">از ۱۳۵۳ · حرکت ادامه دارد.</span>
            <p>
              واردات مستقیم از چین و توزیع در سراسر کشور — از بازار امیرکبیر تا کف
              کارگاه شما.
            </p>
          </div>
          <button type="button" className="dial" onClick={scrollTop} aria-label="بازگشت به بالا">
            <span className="dial__ring" aria-hidden="true" />
            <ArrowUp size={15} />
            <span className="mono">بالا</span>
          </button>
        </div>
      </div>

      <div className="footer__legal container">
        <span>© 2026 {company.legal}. همه حقوق محفوظ است.</span>
        <div className="footer__legal-links">
          <Link to="/contact">حریم خصوصی</Link>
          <Link to="/contact">شرایط استفاده</Link>
          <Link to="/contact">اطلاعات شرکت</Link>
        </div>
      </div>
    </footer>
  )
}

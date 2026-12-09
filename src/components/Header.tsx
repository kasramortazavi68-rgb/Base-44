import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo, { TradingMark } from './Logo'
import OriginFlags from './OriginFlags'
import { ArrowRight, Close, Menu, Phone } from './Icons'
import { company, nav } from '../data/site'
import './header.css'

export default function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header className={`site-header${solid ? ' is-solid' : ''}${open ? ' is-open' : ''}`}>
        <div className="site-header__inner container">
          <Logo variant="crest" />

          <nav className="site-nav" aria-label="منوی اصلی">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => (isActive ? 'is-active' : undefined)}
                end={item.to === '/'}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <OriginFlags />
            <a className="site-header__phone" href={company.phoneHref}>
              <Phone size={14} />
              <span>{company.phone}</span>
            </a>
            <Link to="/contact" className="btn btn--ghost btn--sm">
              استعلام قیمت
              <ArrowRight />
            </Link>
            <button
              type="button"
              className="site-header__burger"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'بستن منو' : 'باز کردن منو'}
            >
              {open ? <Close size={22} /> : <Menu size={22} />}
            </button>
          </div>

          <TradingMark />
        </div>
      </header>

      <div id="mobile-nav" className={`mobile-nav${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <div className="mobile-nav__inner">
          <p className="mobile-nav__label mono">منو</p>
          <ul>
            {nav.map((item, index) => (
              <li key={item.to} style={{ transitionDelay: `${80 + index * 45}ms` }}>
                <Link to={item.to} onClick={() => setOpen(false)}>
                  <span className="mobile-nav__index mono">0{index + 1}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mobile-nav__foot">
            <OriginFlags />
            <a href={company.phoneHref}>{company.phone}</a>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <span className="mono">{company.address}</span>
          </div>
        </div>
      </div>
    </>
  )
}

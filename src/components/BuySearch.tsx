import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Close, Search } from './Icons'
import { categories, products } from '../data/products'
import './buy-search.css'

const categoryName = (slug: string) => categories.find((item) => item.slug === slug)?.name ?? slug

type Props = { open: boolean; onClose: () => void }

/* The parts search that opens over the page from the purchase tab. The plate
   of the trading mark sits behind it as a watermark. */
export default function BuySearch({ open, onClose }: Props) {
  const [term, setTerm] = useState('')
  const inputRef = useRef<HTMLInputElement | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!open) return
    setTerm('')
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80)
    document.body.classList.add('is-locked')
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const needle = term.trim().toLowerCase()

  const results = useMemo(() => {
    if (!needle) return products.slice(0, 4)
    return products
      .filter((product) =>
        [
          product.name,
          product.subtitle,
          product.oem,
          product.brand,
          product.origin,
          categoryName(product.category),
          product.summary,
        ]
          .join(' ')
          .toLowerCase()
          .includes(needle),
      )
      .slice(0, 6)
  }, [needle])

  if (!open) return null

  const submit = (event: FormEvent) => {
    event.preventDefault()
    onClose()
    navigate(needle ? `/catalog?q=${encodeURIComponent(term.trim())}` : '/catalog')
  }

  return (
    <div className="buy-search" role="dialog" aria-modal="true" aria-label="جستجوی قطعات">
      <div className="buy-search__backdrop" onClick={onClose} />

      <div className="buy-search__panel">
        <img className="buy-search__mark" src="/brand/tazari-trading.jpg" alt="" />

        <div className="buy-search__head">
          <div>
            <p className="eyebrow">خرید قطعه</p>
            <h2 className="buy-search__title">دنبال چه قطعه‌ای هستید؟</h2>
          </div>
          <button type="button" className="buy-search__close" onClick={onClose} aria-label="بستن جستجو">
            <Close size={20} />
          </button>
        </div>

        <form className="buy-search__form" onSubmit={submit} role="search">
          <span className="buy-search__icon">
            <Search size={18} />
          </span>
          <input
            ref={inputRef}
            className="buy-search__input"
            type="search"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder="نام قطعه، شماره فنی یا برند…"
            aria-label="جستجوی قطعه"
          />
          <button type="submit" className="btn btn--solid btn--sm">
            جستجو
            <ArrowRight />
          </button>
        </form>

        <ul className="buy-search__list">
          {results.map((product) => (
            <li key={product.slug}>
              <Link to={`/catalog/${product.slug}`} className="buy-search__item" onClick={onClose}>
                <span className="buy-search__item-name">{product.name}</span>
                <span className="buy-search__item-meta mono">
                  {product.brand} · {categoryName(product.category)}
                </span>
                <ArrowRight size={14} />
              </Link>
            </li>
          ))}
        </ul>

        {results.length === 0 && (
          <p className="buy-search__empty">
            چیزی با «{term.trim()}» پیدا نشد. موجودی کامل ما بیش از این گزیده است — درخواست استعلام بفرستید.
          </p>
        )}

        <div className="buy-search__foot">
          <Link to="/catalog" onClick={onClose}>
            همه محصولات در کاتالوگ
          </Link>
          <span className="mono">{products.length} قلم منتشرشده</span>
        </div>
      </div>
    </div>
  )
}

import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { Search } from '../components/Icons'
import { categories, products } from '../data/products'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

export default function Catalog() {
  usePageTitle('کاتالوگ — واردات قطعات خودرو مریدیان')

  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? 'all'
  const query = params.get('q') ?? ''
  const [term, setTerm] = useState(query)

  useEffect(() => {
    setTerm(query)
  }, [query])

  const list = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return products.filter((product) => {
      if (category !== 'all' && product.category !== category) return false
      if (!needle) return true
      const haystack = [
        product.name,
        product.subtitle,
        product.oem,
        product.brand,
        product.origin,
        product.summary,
        ...product.compatibility.map((row) => row.model),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(needle)
    })
  }, [category, query])

  const update = (next: { category?: string; q?: string }) => {
    const search = new URLSearchParams(params)
    if (next.category !== undefined) {
      if (next.category === 'all') search.delete('category')
      else search.set('category', next.category)
    }
    if (next.q !== undefined) {
      if (next.q) search.set('q', next.q)
      else search.delete('q')
    }
    setParams(search, { replace: true })
  }

  const activeName =
    category === 'all' ? 'همه دسته‌ها' : categories.find((c) => c.slug === category)?.name

  return (
    <>
      <PageHero
        eyebrow="کاتالوگ"
        title={
          <>
            مراجع
            <br />
            مهندسی‌شده.
          </>
        }
        lead="گزیده‌ای منتشرشده از بیش از 12,000 مرجع موجود. هر قلم پیش از عرضه با متریال، تلرانس، استاندارد و منشأ مستند می‌شود."
        meta={[
          { label: 'منتشرشده', value: `${products.length} مرجع` },
          { label: 'ارسال', value: '24 ساعت برای موجودی' },
          { label: 'استاندارد', value: 'IATF · ECE R90' },
        ]}
      />

      <section className="catalog" id="categories">
        <div className="container">
          <div className="chips" role="tablist" aria-label="فیلتر بر اساس دسته‌بندی">
            <button
              type="button"
              role="tab"
              aria-selected={category === 'all'}
              className={`chip${category === 'all' ? ' is-active' : ''}`}
              onClick={() => update({ category: 'all' })}
            >
              همه
            </button>
            {categories.map((item) => (
              <button
                key={item.slug}
                type="button"
                role="tab"
                aria-selected={category === item.slug}
                className={`chip${category === item.slug ? ' is-active' : ''}`}
                onClick={() => update({ category: item.slug })}
              >
                {item.short}
              </button>
            ))}
          </div>

          <div className="catalog__bar">
            <label className="catalog__search">
              <Search size={17} />
              <input
                value={term}
                onChange={(event) => {
                  setTerm(event.target.value)
                  update({ q: event.target.value })
                }}
                placeholder="جست‌وجوی قطعه، شماره OEM یا برند"
                aria-label="جست‌وجو در کاتالوگ"
              />
            </label>
            <span className="catalog__count mono">
              {activeName} · {list.length} نتیجه
            </span>
          </div>

          {list.length > 0 ? (
            <div className="catalog__grid">
              {list.map((product, index) => (
                <Reveal key={product.slug} delay={Math.min(index, 5) * 60}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="catalog__empty">
              <p className="eyebrow eyebrow--plain">بدون نتیجه</p>
              <p>
                هیچ‌چیز در گزیده منتشرشده با «{query}» مطابقت ندارد. موجودی کامل ما بیش
                از 12,000 مرجع است — شماره قطعه را بفرستید تا تأمین کنیم.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

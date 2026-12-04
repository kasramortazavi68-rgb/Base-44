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
  usePageTitle('Catalogue — Meridian Automotive Import')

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
    category === 'all' ? 'All categories' : categories.find((c) => c.slug === category)?.name

  return (
    <>
      <PageHero
        eyebrow="Catalogue"
        title={
          <>
            Engineered
            <br />
            references.
          </>
        }
        lead="A published selection from 12,000+ stocked references. Every line is documented with material, tolerance, certification and origin before it is offered."
        meta={[
          { label: 'Published', value: `${products.length} references` },
          { label: 'Dispatch', value: '24 hours on stock' },
          { label: 'Certification', value: 'IATF · ECE R90' },
        ]}
      />

      <section className="catalog" id="categories">
        <div className="container">
          <div className="chips" role="tablist" aria-label="Filter by category">
            <button
              type="button"
              role="tab"
              aria-selected={category === 'all'}
              className={`chip${category === 'all' ? ' is-active' : ''}`}
              onClick={() => update({ category: 'all' })}
            >
              All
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
                placeholder="Search parts, OEM numbers or brands"
                aria-label="Search the catalogue"
              />
            </label>
            <span className="catalog__count mono">
              {activeName} · {list.length} {list.length === 1 ? 'result' : 'results'}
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
              <p className="eyebrow eyebrow--plain">No match</p>
              <p>
                Nothing in the published selection matches “{query}”. Our full inventory
                holds 12,000+ references — send the part number and we will source it.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

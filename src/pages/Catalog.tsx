import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { Search } from '../components/Icons'
import { useCatalog } from '../i18n/content'
import { useCopy } from '../i18n/ui'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

export default function Catalog() {
  const t = useCopy()
  usePageTitle(t.catalog.pageTitle)

  const { products, categories } = useCatalog()
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? ''
  const query = params.get('q') ?? ''
  const [term, setTerm] = useState(query)
  /* A category opens on its own plate; the parts appear once that plate is
     clicked, so the category reads as one entry instead of a filter. */
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    setTerm(query)
  }, [query])

  useEffect(() => {
    setOpened(false)
  }, [category])

  const active = categories.find((item) => item.slug === category)

  const list = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return products.filter((product) => {
      if (category && product.category !== category) return false
      if (!needle) return true
      const haystack = [
        product.name,
        product.subtitle,
        product.brand,
        product.origin,
        product.summary,
        ...product.compatibility.map((row) => row.model),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(needle)
    })
  }, [category, query, products])

  const update = (next: { category?: string; q?: string }) => {
    const search = new URLSearchParams(params)
    if (next.category !== undefined) {
      if (!next.category) search.delete('category')
      else search.set('category', next.category)
    }
    if (next.q !== undefined) {
      if (next.q) search.set('q', next.q)
      else search.delete('q')
    }
    setParams(search, { replace: true })
  }

  const searching = query.trim().length > 0
  const showList = searching || (active ? opened : false)

  return (
    <>
      <PageHero
        eyebrow={t.catalog.eyebrow}
        title={
          <>
            {t.catalog.titleA}
            <br />
            {t.catalog.titleB}
          </>
        }
        lead={t.catalog.lead}
        meta={[
          { label: t.catalog.metaPublished, value: `${products.length} ${t.common.refs}` },
          { label: t.catalog.metaShipping, value: t.catalog.metaShippingValue },
          { label: t.catalog.metaStandard, value: 'IATF · ECE R90' },
        ]}
      />

      <section className="catalog" id="categories">
        <div className="container">
          <div className="chips" role="tablist" aria-label={t.catalog.filterLabel}>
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
                placeholder={t.catalog.searchPlaceholder}
                aria-label={t.catalog.searchAria}
              />
            </label>
            {showList && (
              <span className="catalog__count mono">
                {active ? active.name : t.catalog.allCategories} · {list.length} {t.catalog.results}
              </span>
            )}
          </div>

          {!showList && !active && (
            <div className="cat-entry">
              {categories.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  className="cat-entry__card"
                  onClick={() => update({ category: item.slug })}
                >
                  {item.image && <img src={item.image} alt="" loading="lazy" />}
                  <span className="cat-entry__body">
                    <span className="cat-entry__name">{item.name}</span>
                    <span className="cat-entry__meta mono">
                      {item.count} {t.common.refs}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}

          {active && !showList && (
            <button type="button" className="cat-hero" onClick={() => setOpened(true)}>
              {active.image && <img src={active.image} alt="" loading="lazy" />}
              <span className="cat-hero__body">
                <span className="eyebrow eyebrow--plain">{t.catalog.eyebrow}</span>
                <span className="cat-hero__title">{active.name}</span>
                <span className="cat-hero__hint mono">
                  {active.count} {t.common.refs} · {active.tagline}
                </span>
              </span>
            </button>
          )}

          {showList &&
            (list.length > 0 ? (
              <div className="catalog__grid">
                {list.map((product, index) => (
                  <Reveal key={product.slug} delay={Math.min(index, 5) * 60}>
                    <ProductCard product={product} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="catalog__empty">
                <p className="eyebrow eyebrow--plain">{t.catalog.emptyEyebrow}</p>
                <p>{t.catalog.emptyText.replace('{q}', query)}</p>
              </div>
            ))}
        </div>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom'
import { ArrowRight } from './Icons'
import PartFigure from './PartFigure'
import type { Product } from '../data/products'
import { useCopy } from '../i18n/ui'
import './product-card.css'

type Props = { product: Product; wide?: boolean }

export default function ProductCard({ product, wide = false }: Props) {
  const t = useCopy()

  return (
    <Link to={`/catalog/${product.slug}`} className={`pcard${wide ? ' pcard--wide' : ''}`}>
      <div className="pcard__media">
        {product.image ? (
          <img className="pcard__photo" src={product.image} alt={product.name} loading="lazy" />
        ) : (
          <PartFigure kind={product.figure} label={product.name} index={product.oem} />
        )}
        {product.oem && <span className="pcard__code mono">{product.oem}</span>}
      </div>
      <div className="pcard__body">
        <div className="pcard__meta">
          <span>{product.brand}</span>
          <span className="pcard__dot" aria-hidden="true" />
          <span>{product.origin}</span>
        </div>
        <h3 className="pcard__name">{product.name}</h3>
        <p className="pcard__sub">{product.subtitle}</p>
        <span className="pcard__link">
          {t.common.viewSpecs}
          <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  )
}

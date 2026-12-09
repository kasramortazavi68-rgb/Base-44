import { Link } from 'react-router-dom'
import { Package } from './Icons'
import './floating-buy.css'

/* A purchase tab pinned to the edge of the viewport, so the way to the
   catalogue is one click away on every page while scrolling. */
export default function FloatingBuy() {
  return (
    <Link to="/catalog" className="buy-rail" aria-label="خرید قطعات — رفتن به کاتالوگ محصولات">
      <span className="buy-rail__icon">
        <Package size={18} />
      </span>
      <span className="buy-rail__text">
        <span className="buy-rail__label">خرید</span>
        <span className="buy-rail__hint mono">کاتالوگ قطعات</span>
      </span>
    </Link>
  )
}

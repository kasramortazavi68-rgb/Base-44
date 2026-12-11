import { useState } from 'react'
import { Package } from './Icons'
import BuySearch from './BuySearch'
import './floating-buy.css'

/* A purchase tab pinned to the edge of the viewport. It opens the parts
   search on top of the page, so a visitor can look up a part from anywhere. */
export default function FloatingBuy() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        className="buy-rail"
        onClick={() => setOpen(true)}
        aria-label="خرید قطعات — جستجوی محصولات"
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span className="buy-rail__icon">
          <Package size={18} />
        </span>
        <span className="buy-rail__text">
          <span className="buy-rail__label">خرید</span>
          <span className="buy-rail__hint mono">جستجوی قطعات</span>
        </span>
      </button>
      <BuySearch open={open} onClose={() => setOpen(false)} />
    </>
  )
}

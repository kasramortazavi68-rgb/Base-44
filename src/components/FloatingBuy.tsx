import { useState } from 'react'
import { Package } from './Icons'
import BuySearch from './BuySearch'
import { useCopy } from '../i18n/ui'
import './floating-buy.css'

/* A purchase tab pinned to the edge of the viewport. It opens the parts
   search on top of the page, so a visitor can look up a part from anywhere. */
export default function FloatingBuy() {
  const [open, setOpen] = useState(false)
  const t = useCopy()

  return (
    <>
      <button
        type="button"
        className="buy-rail"
        onClick={() => setOpen(true)}
        aria-label={t.buy.aria}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span className="buy-rail__icon">
          <Package size={18} />
        </span>
        <span className="buy-rail__text">
          <span className="buy-rail__label">{t.buy.label}</span>
          <span className="buy-rail__hint mono">{t.buy.hint}</span>
        </span>
      </button>
      <BuySearch open={open} onClose={() => setOpen(false)} />
    </>
  )
}

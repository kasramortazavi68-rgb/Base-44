import { Link } from 'react-router-dom'

type LogoProps = {
  large?: boolean
  /* 'full' keeps both plates together (footer); 'crest' leaves the trading
     plate for the opposite edge of the header. */
  variant?: 'full' | 'crest'
}

export default function Logo({ large = false, variant = 'full' }: LogoProps) {
  return (
    <Link to="/" className={`logo${large ? ' logo--large' : ''}`} aria-label="بازرگانی طزری — خانه">
      <span className="logo__plates">
        {variant === 'full' && (
          <span className="logo__plate">
            <img src="/brand/tazari-trading.jpg" alt="" />
          </span>
        )}
        <span className="logo__plate logo__plate--wide">
          <img src="/brand/tazari-crest.jpg" alt="" />
        </span>
      </span>
      <span className="logo__type">
        <span className="logo__name">TAZARI</span>
        <span className="logo__sub">بازرگانی و واردات قطعات</span>
      </span>
    </Link>
  )
}

/* The trading plate on its own, for the far edge of the header. */
export function TradingMark() {
  return (
    <Link to="/" className="logo logo--far" aria-label="بازرگانی طزری — خانه">
      <span className="logo__plate">
        <img src="/brand/tazari-trading.jpg" alt="" />
      </span>
    </Link>
  )
}

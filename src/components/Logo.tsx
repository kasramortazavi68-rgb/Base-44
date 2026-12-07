import { Link } from 'react-router-dom'

export default function Logo({ large = false }: { large?: boolean }) {
  return (
    <Link to="/" className={`logo${large ? ' logo--large' : ''}`} aria-label="بازرگانی طزری — خانه">
      <span className="logo__plates">
        <span className="logo__plate">
          <img src="/brand/tazari-trading.jpg" alt="" />
        </span>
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

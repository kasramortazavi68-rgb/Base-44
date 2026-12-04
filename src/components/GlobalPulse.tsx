import Reveal from './Reveal'
import './global-pulse.css'

const hubs = [
  { name: 'Detroit', fa: 'دیترویت', country: 'US', x: 210, y: 205, side: 'left' },
  { name: 'São Paulo', fa: 'سائوپائولو', country: 'BR', x: 300, y: 410, side: 'left' },
  { name: 'Hamburg', fa: 'هامبورگ', country: 'DE', x: 570, y: 150, side: 'right' },
  { name: 'Tehran', fa: 'تهران', country: 'IR', x: 640, y: 215, side: 'left', primary: true },
  { name: 'Dubai', fa: 'دبی', country: 'AE', x: 705, y: 270, side: 'right' },
  { name: 'Shanghai', fa: 'شانگهای', country: 'CN', x: 880, y: 235, side: 'right' },
  { name: 'Tokyo', fa: 'توکیو', country: 'JP', x: 985, y: 225, side: 'right' },
]

const lanes = [
  'M210 205 Q390 110 570 150',
  'M300 410 Q400 240 570 150',
  'M880 235 Q730 60 570 150',
  'M985 225 Q860 150 705 270',
  'M640 215 Q672 240 705 270',
  'M705 270 Q640 150 570 150',
  'M880 235 Q935 205 985 225',
]

export default function GlobalPulse() {
  return (
    <section className="pulse section section--dark" aria-labelledby="pulse-title">
      <div className="container">
        <div className="pulse__head">
          <Reveal>
            <p className="eyebrow">شبکه تأمین</p>
            <h2 id="pulse-title" className="title pulse__title">
              یک زنجیره تأمین،
              <br />
              مهندسی‌شده از ابتدا تا انتها.
            </h2>
          </Reveal>
          <Reveal delay={120} className="pulse__aside">
            <p className="lead">
              سازندگان معتبر چهار قاره را در یک میز تأمین تجمیع می‌کنیم — یک فاکتور، یک
              برنامه زمانی و یک مسئول، از درِ کارخانه تا کف کارگاه.
            </p>
            <ul className="pulse__facts">
              <li>
                <span className="mono">مسیرها</span>
                <strong>7 کریدور فعال</strong>
              </li>
              <li>
                <span className="mono">زمان تحویل</span>
                <strong>4 تا 9 روز هوایی</strong>
              </li>
              <li>
                <span className="mono">تجمیع</span>
                <strong>تهران · دبی · شانگهای</strong>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal className="pulse__canvas" delay={80}>
          <svg viewBox="0 0 1200 520" role="img" aria-label="مسیرهای واردات میان هاب‌های تأمین مریدیان">
            <defs>
              <linearGradient id="lane" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#C5B358" stopOpacity="0.05" />
                <stop offset="50%" stopColor="#C5B358" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#C5B358" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            <g className="pulse__grid">
              {Array.from({ length: 11 }, (_, index) => (
                <line key={`v${index}`} x1={100 + index * 100} y1="30" x2={100 + index * 100} y2="490" />
              ))}
              {Array.from({ length: 6 }, (_, index) => (
                <line key={`h${index}`} x1="60" y1={70 + index * 80} x2="1140" y2={70 + index * 80} />
              ))}
            </g>

            <g className="pulse__lanes">
              {lanes.map((d, index) => (
                <path key={d} d={d} id={`lane-${index}`} className="pulse__lane" />
              ))}
            </g>

            <path d="M880 235 Q730 60 570 150" id="lane-main" fill="none" stroke="none" />
            <circle r="3" className="pulse__traveler">
              <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
                <mpath href="#lane-main" />
              </animateMotion>
            </circle>

            <g>
              {hubs.map((hub) => (
                <g key={hub.name} className="pulse__hub">
                  <circle cx={hub.x} cy={hub.y} r="11" className="pulse__halo" />
                  <circle cx={hub.x} cy={hub.y} r="4" className={hub.primary ? 'pulse__node is-primary' : 'pulse__node'} />
                  <text
                    x={hub.side === 'left' ? hub.x - 18 : hub.x + 18}
                    y={hub.y + 4}
                    textAnchor={hub.side === 'left' ? 'end' : 'start'}
                    className="pulse__label"
                  >
                    {hub.name}
                    <tspan className="pulse__label-sub" dx="7">
                      {hub.country}
                    </tspan>
                  </text>
                </g>
              ))}
            </g>
          </svg>
          <div className="pulse__legend mono">
            <span>مسیرهای واردات</span>
            <span>240 تأمین‌کننده معتبر</span>
            <span>تأمین در 38 کشور</span>
          </div>
        </Reveal>

        <ul className="pulse__lanes-list">
          {hubs.map((hub) => (
            <li key={hub.name}>
              <span className="mono">{hub.country}</span>
              <strong>{hub.fa}</strong>
              <span className="mono">هاب</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

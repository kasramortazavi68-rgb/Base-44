import Reveal from './Reveal'
import './global-pulse.css'

const hubs = [
  { name: 'Tehran', fa: 'تهران', country: 'IR', x: 420, y: 240, side: 'left', primary: true },
  { name: 'Dubai', fa: 'دبی', country: 'AE', x: 620, y: 330, side: 'left' },
  { name: 'Shanghai', fa: 'شانگهای', country: 'CN', x: 900, y: 180, side: 'right' },
  { name: 'Guangzhou', fa: 'گوانگژو', country: 'CN', x: 880, y: 300, side: 'right' },
]

const lanes = [
  'M900 180 Q700 90 420 240',
  'M900 180 Q780 290 620 330',
  'M880 300 Q760 330 620 330',
  'M620 330 Q500 300 420 240',
  'M880 300 Q700 400 420 240',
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
              تأمین مستقیم از کارخانه‌های چین و تجمیع در تهران — یک فاکتور، یک برنامه
              زمانی و یک مسئول، از درِ کارخانه تا کف کارگاه.
            </p>
            <ul className="pulse__facts">
              <li>
                <span className="mono">مسیرها</span>
                <strong>کریدور چین ← ایران</strong>
              </li>
              <li>
                <span className="mono">زمان تحویل</span>
                <strong>4 تا 9 روز هوایی</strong>
              </li>
              <li>
                <span className="mono">تجمیع</span>
                <strong>شانگهای · گوانگژو · تهران</strong>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal className="pulse__canvas" delay={80}>
          <svg viewBox="0 0 1200 520" role="img" aria-label="کریدور واردات از چین به ایران و توزیع در سراسر کشور">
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

            <path d="M900 180 Q700 90 420 240" id="lane-main" fill="none" stroke="none" />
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
            <span>کریدور چین</span>
            <span>۴۰ نماینده فروش</span>
            <span>توزیع در تمام استان‌ها</span>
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

import Reveal from './Reveal'
import './global-pulse.css'

const hubs = [
  { name: 'Detroit', country: 'US', x: 210, y: 205, side: 'left' },
  { name: 'São Paulo', country: 'BR', x: 300, y: 410, side: 'left' },
  { name: 'Hamburg', country: 'DE', x: 570, y: 150, side: 'right', primary: true },
  { name: 'Istanbul', country: 'TR', x: 640, y: 215, side: 'left' },
  { name: 'Dubai', country: 'AE', x: 705, y: 270, side: 'right' },
  { name: 'Shanghai', country: 'CN', x: 880, y: 235, side: 'right' },
  { name: 'Tokyo', country: 'JP', x: 985, y: 225, side: 'right' },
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
            <p className="eyebrow">Global pulse</p>
            <h2 id="pulse-title" className="title pulse__title">
              One supply chain,
              <br />
              engineered end to end.
            </h2>
          </Reveal>
          <Reveal delay={120} className="pulse__aside">
            <p className="lead">
              We consolidate certified manufacturers across four continents into a
              single procurement desk — one invoice, one schedule, one point of
              accountability from factory gate to workshop floor.
            </p>
            <ul className="pulse__facts">
              <li>
                <span className="mono">Lanes</span>
                <strong>7 active corridors</strong>
              </li>
              <li>
                <span className="mono">Lead time</span>
                <strong>4 – 9 days by air</strong>
              </li>
              <li>
                <span className="mono">Consolidation</span>
                <strong>Hamburg · Dubai · Shanghai</strong>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal className="pulse__canvas" delay={80}>
          <svg viewBox="0 0 1200 520" role="img" aria-label="Import lanes between Meridian supply hubs">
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
            <span>Import lanes</span>
            <span>240 certified suppliers</span>
            <span>38 countries served</span>
          </div>
        </Reveal>

        <ul className="pulse__lanes-list">
          {hubs.map((hub) => (
            <li key={hub.name}>
              <span className="mono">{hub.country}</span>
              <strong>{hub.name}</strong>
              <span className="mono">Hub</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

import { useId } from 'react'
import './part-figure.css'

export type PartKind =
  | 'disc'
  | 'caliper'
  | 'turbo'
  | 'chain'
  | 'coilover'
  | 'controlarm'
  | 'injector'
  | 'sensor'
  | 'radiator'
  | 'intercooler'
  | 'axle'
  | 'flywheel'

const ink = { stroke: '#FDFCFB', strokeOpacity: 0.55, strokeWidth: 1.2, fill: 'none' }
const gold = { stroke: '#C5B358', strokeOpacity: 0.85, strokeWidth: 1.1, fill: 'none' }
const dim = { stroke: '#FDFCFB', strokeOpacity: 0.28, strokeWidth: 0.8, fill: 'none' }

const mono = {
  fontFamily: "'JetBrains Mono', ui-monospace, monospace",
  fontSize: 8,
  letterSpacing: '0.18em',
  fill: 'rgba(197,179,88,0.85)',
}

function bolts(cx: number, cy: number, radius: number, count: number, r = 5) {
  return Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2 - Math.PI / 2
    return (
      <circle
        key={index}
        cx={cx + Math.cos(angle) * radius}
        cy={cy + Math.sin(angle) * radius}
        r={r}
      />
    )
  })
}

function figure(kind: PartKind) {
  switch (kind) {
    case 'disc':
      return (
        <>
          <g {...ink}>
            <circle cx="200" cy="160" r="104" />
            <circle cx="200" cy="160" r="80" />
            <circle cx="200" cy="160" r="44" />
            <circle cx="200" cy="160" r="14" />
            {bolts(200, 160, 30, 5)}
          </g>
          <g {...gold}>
            {Array.from({ length: 14 }, (_, index) => {
              const angle = (index / 14) * Math.PI * 2
              return (
                <line
                  key={index}
                  x1={200 + Math.cos(angle) * 84}
                  y1={160 + Math.sin(angle) * 84}
                  x2={200 + Math.cos(angle) * 100}
                  y2={160 + Math.sin(angle) * 100}
                />
              )
            })}
            <path d="M136 62h128a10 10 0 0 1 10 10v18a10 10 0 0 1-10 10H136a10 10 0 0 1-10-10V72a10 10 0 0 1 10-10Z" />
            <circle cx="176" cy="81" r="7" />
            <circle cx="224" cy="81" r="7" />
          </g>
          <g {...dim}>
            <line x1="96" y1="292" x2="304" y2="292" />
            <line x1="96" y1="286" x2="96" y2="298" />
            <line x1="304" y1="286" x2="304" y2="298" />
          </g>
          <text x="200" y="285" textAnchor="middle" {...mono}>
            Ø 380
          </text>
        </>
      )

    case 'caliper':
      return (
        <>
          <g {...ink}>
            <path d="M120 96h160a16 16 0 0 1 16 16v96a16 16 0 0 1-16 16H120a16 16 0 0 1-16-16v-96a16 16 0 0 1 16-16Z" />
            <path d="M132 122h136M132 198h136" />
            <circle cx="122" cy="108" r="6" />
            <circle cx="278" cy="108" r="6" />
          </g>
          <g {...gold}>
            <circle cx="156" cy="160" r="22" />
            <circle cx="200" cy="160" r="22" />
            <circle cx="244" cy="160" r="22" />
            <circle cx="156" cy="160" r="9" />
            <circle cx="200" cy="160" r="9" />
            <circle cx="244" cy="160" r="9" />
          </g>
          <g {...dim}>
            <line x1="104" y1="238" x2="296" y2="238" />
            <line x1="104" y1="232" x2="104" y2="244" />
            <line x1="296" y1="232" x2="296" y2="244" />
          </g>
          <text x="200" y="258" textAnchor="middle" {...mono}>
            6-PISTON · MONOBLOC
          </text>
        </>
      )

    case 'turbo':
      return (
        <>
          <g {...ink}>
            <circle cx="168" cy="152" r="86" />
            <circle cx="168" cy="152" r="30" />
            <circle cx="168" cy="152" r="10" />
            <path d="M282 108h44a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10h-44" />
            <path d="M168 66v-18M168 238v16" />
          </g>
          <g {...gold}>
            <path d="M168 66a86 86 0 0 1 74 130" />
            <path d="M120 100a86 86 0 0 1 96-32" />
            {Array.from({ length: 8 }, (_, index) => {
              const angle = (index / 8) * Math.PI * 2
              return (
                <line
                  key={index}
                  x1={168 + Math.cos(angle) * 12}
                  y1={152 + Math.sin(angle) * 12}
                  x2={168 + Math.cos(angle) * 28}
                  y2={152 + Math.sin(angle) * 28}
                />
              )
            })}
            <circle cx="282" cy="186" r="30" />
            <circle cx="282" cy="186" r="12" />
            <path d="M252 186h-34" strokeDasharray="4 4" />
          </g>
          <text x="60" y="292" {...mono}>
            VGT · WATER-COOLED
          </text>
        </>
      )

    case 'chain':
      return (
        <>
          <g {...ink}>
            <circle cx="132" cy="160" r="42" />
            <circle cx="268" cy="160" r="42" />
            <circle cx="132" cy="160" r="12" />
            <circle cx="268" cy="160" r="12" />
          </g>
          <g {...gold}>
            <circle cx="132" cy="160" r="50" strokeDasharray="4 5" />
            <circle cx="268" cy="160" r="50" strokeDasharray="4 5" />
            <path
              d="M132 110h136a50 50 0 0 1 0 100H132a50 50 0 0 1 0-100Z"
              strokeDasharray="7 5"
              strokeWidth="2"
            />
          </g>
          <g {...dim}>
            <line x1="182" y1="72" x2="218" y2="72" />
            <line x1="182" y1="66" x2="182" y2="78" />
            <line x1="218" y1="66" x2="218" y2="78" />
          </g>
          <text x="200" y="60" textAnchor="middle" {...mono}>
            PRE-STRETCHED
          </text>
        </>
      )

    case 'coilover':
      return (
        <>
          <g {...ink}>
            <rect x="172" y="46" width="56" height="16" rx="3" />
            <circle cx="200" cy="54" r="6" />
            <rect x="184" y="140" width="32" height="132" rx="4" />
            <rect x="176" y="176" width="48" height="10" rx="2" />
            <rect x="176" y="222" width="48" height="10" rx="2" />
            <circle cx="200" cy="288" r="13" />
            <circle cx="200" cy="288" r="6" />
            <line x1="200" y1="62" x2="200" y2="140" />
          </g>
          <g {...gold}>
            <path d="M170 72h60M170 148h60" />
            <path d="M170 78l60 10-60 10 60 10-60 10 60 10-60 10" />
            <line x1="200" y1="272" x2="200" y2="288" />
          </g>
          <text x="240" y="120" {...mono}>
            16-POS
          </text>
        </>
      )

    case 'controlarm':
      return (
        <>
          <g {...ink}>
            <path d="M112 226 200 108l96 96" strokeLinejoin="round" />
            <path d="M112 226 296 204M200 108l-14 100 110 -4" strokeOpacity="0.3" />
            <circle cx="112" cy="226" r="17" />
            <circle cx="112" cy="226" r="8" />
            <circle cx="200" cy="108" r="15" />
            <circle cx="200" cy="108" r="7" />
            <circle cx="296" cy="204" r="17" />
            <circle cx="296" cy="204" r="8" />
          </g>
          <g {...gold}>
            <path d="M112 209a17 17 0 0 1 0 34" />
            <path d="M296 187a17 17 0 0 1 0 34" />
          </g>
          <text x="60" y="292" {...mono}>
            FORGED 6082-T6
          </text>
        </>
      )

    case 'injector':
      return (
        <>
          <g {...ink}>
            <rect x="186" y="56" width="28" height="40" rx="3" />
            <rect x="178" y="96" width="44" height="104" rx="5" />
            <path d="M178 200h44l-10 42h-24Z" strokeLinejoin="round" />
            <line x1="192" y1="56" x2="192" y2="46" />
            <line x1="208" y1="56" x2="208" y2="46" />
          </g>
          <g {...gold}>
            <line x1="178" y1="118" x2="222" y2="118" />
            <line x1="178" y1="176" x2="222" y2="176" />
            <path d="M196 244l-8 22M200 244v24M204 244l8 22" strokeOpacity="0.6" />
          </g>
          <g {...dim}>
            <line x1="236" y1="96" x2="236" y2="200" />
            <line x1="230" y1="96" x2="242" y2="96" />
            <line x1="230" y1="200" x2="242" y2="200" />
          </g>
          <text x="252" y="152" {...mono}>
            2200 BAR
          </text>
        </>
      )

    case 'sensor':
      return (
        <>
          <g {...ink}>
            <rect x="180" y="52" width="40" height="34" rx="3" />
            <rect x="176" y="86" width="48" height="52" rx="6" />
            <path d="M170 138h60l-8 20h-44Z" strokeLinejoin="round" />
            <rect x="188" y="158" width="24" height="86" />
            <line x1="188" y1="176" x2="212" y2="176" />
            <line x1="188" y1="190" x2="212" y2="190" />
            <line x1="188" y1="204" x2="212" y2="204" />
            <line x1="188" y1="218" x2="212" y2="218" />
          </g>
          <g {...gold}>
            <line x1="190" y1="62" x2="190" y2="78" />
            <line x1="200" y1="62" x2="200" y2="78" />
            <line x1="210" y1="62" x2="210" y2="78" />
          </g>
          <text x="60" y="292" {...mono}>
            ±1.5% OUTPUT
          </text>
        </>
      )

    case 'radiator':
      return (
        <>
          <g {...ink}>
            <rect x="88" y="74" width="224" height="172" rx="4" />
            <rect x="88" y="74" width="224" height="18" rx="3" />
            <rect x="88" y="228" width="224" height="18" rx="3" />
            <rect x="104" y="54" width="26" height="20" rx="2" />
            <rect x="270" y="246" width="26" height="20" rx="2" />
          </g>
          <g {...gold} strokeOpacity="0.5">
            {Array.from({ length: 26 }, (_, index) => (
              <line key={index} x1={100 + index * 8} y1="96" x2={100 + index * 8} y2="224" />
            ))}
          </g>
          <text x="200" y="292" textAnchor="middle" {...mono}>
            42 MM · 2-ROW CORE
          </text>
        </>
      )

    case 'intercooler':
      return (
        <>
          <g {...ink}>
            <rect x="96" y="104" width="208" height="112" rx="3" />
            <path d="M96 104h-24a10 10 0 0 0-10 10v92a10 10 0 0 0 10 10h24" />
            <path d="M304 104h24a10 10 0 0 1 10 10v92a10 10 0 0 1-10 10h-24" />
            <rect x="52" y="128" width="18" height="24" rx="4" />
            <rect x="330" y="168" width="18" height="24" rx="4" />
          </g>
          <g {...gold} strokeOpacity="0.45">
            {Array.from({ length: 12 }, (_, index) => (
              <line key={index} x1="100" y1={112 + index * 8} x2="300" y2={112 + index * 8} />
            ))}
          </g>
          <text x="200" y="292" textAnchor="middle" {...mono}>
            BAR &amp; PLATE · 76 MM
          </text>
        </>
      )

    case 'axle':
      return (
        <>
          <g {...ink}>
            <rect x="132" y="150" width="136" height="20" rx="10" />
            <circle cx="108" cy="160" r="34" />
            <circle cx="108" cy="160" r="14" />
            <circle cx="292" cy="160" r="34" />
            <circle cx="292" cy="160" r="14" />
            <rect x="188" y="140" width="24" height="40" rx="4" />
          </g>
          <g {...gold}>
            <path d="M132 142a18 18 0 0 1 0 36M144 144a16 16 0 0 1 0 32M156 146a14 14 0 0 1 0 28" />
            <path d="M268 142a18 18 0 0 0 0 36M256 144a16 16 0 0 0 0 32M244 146a14 14 0 0 0 0 28" />
          </g>
          <g {...dim}>
            <line x1="108" y1="240" x2="292" y2="240" />
            <line x1="108" y1="234" x2="108" y2="246" />
            <line x1="292" y1="234" x2="292" y2="246" />
          </g>
          <text x="200" y="262" textAnchor="middle" {...mono}>
            BALANCED &lt; 8 g·cm
          </text>
        </>
      )

    case 'flywheel':
      return (
        <>
          <g {...ink}>
            <circle cx="200" cy="160" r="104" strokeDasharray="5 4" strokeWidth="6" strokeOpacity="0.3" />
            <circle cx="200" cy="160" r="98" />
            <circle cx="200" cy="160" r="82" />
            <circle cx="200" cy="160" r="18" />
            {bolts(200, 160, 60, 6, 6)}
          </g>
          <g {...gold}>
            <circle cx="200" cy="160" r="104" strokeDasharray="3 6" strokeWidth="2" />
            <circle cx="200" cy="160" r="52" strokeDasharray="2 8" strokeOpacity="0.5" />
          </g>
          <g {...dim}>
            <line x1="96" y1="292" x2="304" y2="292" />
            <line x1="96" y1="286" x2="96" y2="298" />
            <line x1="304" y1="286" x2="304" y2="298" />
          </g>
          <text x="200" y="285" textAnchor="middle" {...mono}>
            Ø 240 · 420 NM
          </text>
        </>
      )

    default:
      return null
  }
}

type Props = {
  kind: PartKind
  label: string
  index?: string
}

export default function PartFigure({ kind, label, index = 'FIG. 01' }: Props) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className="figure" viewBox="0 0 400 320" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`glow-${id}`} cx="50%" cy="46%" r="62%">
          <stop offset="0%" stopColor="#C5B358" stopOpacity="0.14" />
          <stop offset="70%" stopColor="#C5B358" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#0E0E0E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="320" fill="#101010" />
      <rect width="400" height="320" fill={`url(#glow-${id})`} />
      <g className="figure__grid">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="320" />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 50} x2="400" y2={i * 50} />
        ))}
      </g>
      <g className="figure__part">{figure(kind)}</g>
      <g className="figure__ticks">
        <path d="M18 34V18h16M366 18h16v16M382 286v16h-16M34 302H18v-16" />
      </g>
      <text x="18" y="16" {...mono} fontSize="7">
        {index}
      </text>
      <text x="382" y="16" textAnchor="end" {...mono} fontSize="7">
        MERIDIAN
      </text>
    </svg>
  )
}

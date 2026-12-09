import type { ReactNode } from 'react'
import OriginFlags from './OriginFlags'

type Props = {
  eyebrow: string
  title: ReactNode
  lead?: string
  meta?: { label: string; value: string }[]
  children?: ReactNode
}

export default function PageHero({ eyebrow, title, lead, meta = [], children }: Props) {
  return (
    <header className="page-hero">
      {/* Inner-page heroes keep the home film alive: a drifting crest, the
          import flags and a slow wind pass over the flat black stage. */}
      <div className="page-hero__motion" aria-hidden="true">
        <span className="page-hero__gust" />
        <span className="page-hero__gust page-hero__gust--b" />
        <img className="page-hero__crest" src="/brand/tazari-crest.jpg" alt="" />
        <span className="page-hero__flags">
          <OriginFlags label={false} />
        </span>
      </div>
      <div className="container page-hero__inner">
        <div className="page-hero__title-wrap">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="page-hero__title">{title}</h1>
        </div>
        <div className="page-hero__aside">
          {lead && <p className="lead">{lead}</p>}
          {meta.length > 0 && (
            <dl className="page-hero__meta">
              {meta.map((item) => (
                <div key={item.label}>
                  <dt className="mono">{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {children}
        </div>
      </div>
    </header>
  )
}

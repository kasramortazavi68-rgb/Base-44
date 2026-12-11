import type { ReactNode } from 'react'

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
      {/* Inner-page heroes keep the home film alive: the Tazari crest floats as
          a large, faint watermark behind the whole black header — part of the
          background, in its own colours, never a plate or card. */}
      <div className="page-hero__motion" aria-hidden="true">
        <span className="page-hero__watermark">
          <img src="/brand/tazari-crest-gold.png" alt="" />
        </span>
        <span className="page-hero__gust" />
        <span className="page-hero__gust page-hero__gust--b" />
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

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

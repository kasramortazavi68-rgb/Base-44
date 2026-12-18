import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { ArrowRight } from '../components/Icons'
import { incoming, incomingStatusOrder } from '../data/incoming'
import { useCopy } from '../i18n/ui'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

/* What is on the water, at customs or just landed, grouped by how far along it
   is — so a customer can decide whether to wait for a load or ask for stock. */
export default function Incoming() {
  const t = useCopy()
  usePageTitle(t.incoming.pageTitle)

  const groups = incomingStatusOrder
    .map((status) => ({ status, rows: incoming.filter((row) => row.status === status) }))
    .filter((group) => group.rows.length > 0)

  return (
    <>
      <PageHero
        eyebrow={t.incoming.eyebrow}
        title={
          <>
            {t.incoming.titleA}
            <br />
            {t.incoming.titleB}
          </>
        }
        lead={t.incoming.lead}
        meta={[
          { label: t.incoming.metaLanes, value: t.incoming.metaLanesValue },
          { label: t.incoming.metaUpdated, value: t.incoming.metaUpdatedValue },
          { label: t.incoming.metaCount, value: `${incoming.length}` },
        ]}
      />

      <section className="section">
        <div className="container">
          {groups.map((group) => (
            <div className="incoming" key={group.status}>
              <div className="incoming__head">
                <h2 className="incoming__title">{t.incoming.status[group.status]}</h2>
                <span className="mono incoming__count">
                  {group.rows.length} {t.incoming.items}
                </span>
              </div>
              <ul className="incoming__list">
                {group.rows.map((row) => (
                  <li key={`${group.status}-${row.product}`}>
                    <span className="incoming__name">{row.product}</span>
                    <span className="mono incoming__brand">{row.brand}</span>
                    <span className="mono incoming__qty">{row.qty}</span>
                    <span className="mono incoming__eta">{row.eta}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="incoming__foot">
            <p>{t.incoming.note}</p>
            <Link to="/contact" className="btn btn--solid">
              {t.incoming.cta}
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Close, Send, Spark } from './Icons'
import { useCatalog, useSite } from '../i18n/content'
import { useLocale } from '../i18n/locale'
import { useCopy } from '../i18n/ui'
import { answer, assistantCopy, type Answer } from '../lib/assistant'
import './ask-rail.css'

type Message = { role: 'user'; text: string } | { role: 'assistant'; text: string; links: Answer['links'] }

/* The assistant tab mirrors the purchase tab on the opposite corner: pinned to
   the viewport so it follows every scroll, and it answers from the catalogue,
   the brand list and the company/service copy already on the site. */
export default function AskRail() {
  const [open, setOpen] = useState(false)
  const [term, setTerm] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const { locale } = useLocale()
  const t = useCopy()
  const copy = assistantCopy[locale]
  const { products, categories, brands } = useCatalog()
  const { company, branches, coverage } = useSite()
  const inputRef = useRef<HTMLInputElement | null>(null)
  const endRef = useRef<HTMLDivElement | null>(null)

  const context = useMemo(
    () => ({
      locale,
      company,
      branches,
      coverage,
      products,
      categories,
      brands,
      services: t.services,
    }),
    [locale, company, branches, coverage, products, categories, brands, t.services],
  )

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'nearest' })
  }, [messages, open])

  const ask = (question: string) => {
    const value = question.trim()
    if (!value) return
    const reply = answer(value, context)
    setMessages((current) => [...current, { role: 'user', text: value }, { role: 'assistant', ...reply }])
    setTerm('')
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    ask(term)
  }

  return (
    <>
      <button
        type="button"
        className="ask-rail"
        onClick={() => setOpen((value) => !value)}
        aria-label={copy.aria}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span className="ask-rail__icon">
          <Spark size={18} />
        </span>
        <span className="ask-rail__text">
          <span className="ask-rail__label">{copy.label}</span>
          <span className="ask-rail__hint mono">{copy.hint}</span>
        </span>
      </button>

      <div
        className={`ask-panel${open ? ' is-open' : ''}`}
        role="dialog"
        aria-label={copy.title}
        aria-hidden={!open}
      >
        <div className="ask-panel__head">
          <div>
            <p className="ask-panel__eyebrow mono">{copy.eyebrow}</p>
            <h2 className="ask-panel__title">{copy.title}</h2>
          </div>
          <button type="button" className="ask-panel__close" onClick={() => setOpen(false)} aria-label={copy.close}>
            <Close size={18} />
          </button>
        </div>

        <div className="ask-panel__log">
          <div className="ask-msg ask-msg--bot">
            <p>{copy.greeting}</p>
          </div>

          {messages.length === 0 && (
            <div className="ask-panel__chips">
              {copy.chips.map((chip) => (
                <button key={chip} type="button" onClick={() => ask(chip)}>
                  {chip}
                </button>
              ))}
            </div>
          )}

          {messages.map((message, index) => (
            <div key={index} className={`ask-msg ask-msg--${message.role === 'user' ? 'user' : 'bot'}`}>
              <p>{message.text}</p>
              {message.role === 'assistant' && message.links.length > 0 && (
                <div className="ask-msg__links">
                  {message.links.map((item) => (
                    <Link key={`${item.to}-${item.label}`} to={item.to} onClick={() => setOpen(false)}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form className="ask-panel__form" onSubmit={onSubmit}>
          <input
            ref={inputRef}
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder={copy.placeholder}
            aria-label={copy.placeholder}
          />
          <button type="submit" aria-label={copy.send} disabled={!term.trim()}>
            <Send size={16} />
          </button>
        </form>
      </div>
    </>
  )
}

import { useEffect, useState, type FormEvent } from 'react'
import { ArrowRight, Check } from './Icons'
import { useCopy } from '../i18n/ui'
import './quote-form.css'

type Props = {
  product?: string
  compact?: boolean
}

type State = 'idle' | 'sending' | 'sent' | 'error'

export default function QuoteForm({ product, compact = false }: Props) {
  const [state, setState] = useState<State>('idle')
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')
  const [message, setMessage] = useState('')
  const t = useCopy()

  useEffect(() => {
    if (product) {
      setMessage(t.quote.prefilled.replace('{product}', product))
    }
  }, [product, t])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setState('sending')
    setError('')

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          company: data.get('company'),
          email: data.get('email'),
          phone: data.get('phone'),
          partNumber: data.get('partNumber'),
          vehicle: data.get('vehicle'),
          message: data.get('message'),
        }),
      })
      const payload = await response.json().catch(() => ({}))
      if (!response.ok) {
        setError(payload.error ?? t.quote.errorGeneric)
        setState('error')
        return
      }
      setReference(String(payload.id ?? '').slice(0, 8).toUpperCase())
      setState('sent')
      form.reset()
    } catch {
      setError(t.quote.errorNetwork)
      setState('error')
    }
  }

  if (state === 'sent') {
    return (
      <div className="qform qform--done" role="status">
        <span className="qform__check">
          <Check size={22} />
        </span>
        <h3 className="title title--sm">{t.quote.sentTitle}</h3>
        <p>
          {t.quote.sentText} <strong>MR-{reference || '00000000'}</strong>
        </p>
        <button type="button" className="text-link" onClick={() => setState('idle')}>
          {t.quote.again}
        </button>
      </div>
    )
  }

  return (
    <form className={`qform${compact ? ' qform--compact' : ''}`} onSubmit={submit}>
      <div className="qform__grid">
        <label className="field">
          <span>{t.quote.name}</span>
          <input name="name" required autoComplete="name" placeholder={t.quote.namePlaceholder} />
        </label>
        <label className="field">
          <span>{t.quote.company}</span>
          <input name="company" autoComplete="organization" placeholder={t.quote.companyPlaceholder} />
        </label>
        <label className="field">
          <span>{t.quote.email}</span>
          <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" dir="ltr" />
        </label>
        <label className="field">
          <span>{t.quote.phone}</span>
          <input name="phone" autoComplete="tel" placeholder="0912 …" dir="ltr" />
        </label>
        <label className="field">
          <span>{t.quote.part}</span>
          <input name="partNumber" placeholder={t.quote.partPlaceholder} />
        </label>
        <label className="field">
          <span>{t.quote.vehicle}</span>
          <input name="vehicle" placeholder={t.quote.vehiclePlaceholder} />
        </label>
      </div>

      <label className="field field--full">
        <span>{t.quote.request}</span>
        <textarea
          name="message"
          required
          rows={4}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={t.quote.requestPlaceholder}
        />
      </label>

      {error && <p className="qform__error">{error}</p>}

      <div className="qform__foot">
        <p className="qform__note mono">{t.quote.note}</p>
        <button type="submit" className="btn btn--solid" disabled={state === 'sending'}>
          {state === 'sending' ? t.quote.sending : t.quote.submit}
          <ArrowRight />
        </button>
      </div>
    </form>
  )
}

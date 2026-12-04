import { useEffect, useState, type FormEvent } from 'react'
import { ArrowRight, Check } from './Icons'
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

  useEffect(() => {
    if (product) {
      setMessage(
        `I would like a quotation for ${product}, including availability, lead time and freight to my location.`,
      )
    }
  }, [product])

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
        setError(payload.error ?? 'We could not send your request. Please try again.')
        setState('error')
        return
      }
      setReference(String(payload.id ?? '').slice(0, 8).toUpperCase())
      setState('sent')
      form.reset()
    } catch {
      setError('Network unavailable. Please try again or call our procurement desk.')
      setState('error')
    }
  }

  if (state === 'sent') {
    return (
      <div className="qform qform--done" role="status">
        <span className="qform__check">
          <Check size={22} />
        </span>
        <h3 className="title title--sm">Request received</h3>
        <p>
          A procurement specialist will reply within one business day. Your reference is{' '}
          <strong>MQ-{reference || '00000000'}</strong>.
        </p>
        <button type="button" className="text-link" onClick={() => setState('idle')}>
          Send another request
        </button>
      </div>
    )
  }

  return (
    <form className={`qform${compact ? ' qform--compact' : ''}`} onSubmit={submit}>
      <div className="qform__grid">
        <label className="field">
          <span>Name</span>
          <input name="name" required autoComplete="name" placeholder="Full name" />
        </label>
        <label className="field">
          <span>Company</span>
          <input name="company" autoComplete="organization" placeholder="Company or workshop" />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
        </label>
        <label className="field">
          <span>Phone</span>
          <input name="phone" autoComplete="tel" placeholder="+49 …" />
        </label>
        <label className="field">
          <span>Part number or VIN</span>
          <input name="partNumber" placeholder="OEM number / 17-digit VIN" />
        </label>
        <label className="field">
          <span>Vehicle</span>
          <input name="vehicle" placeholder="Make, model, year, engine" />
        </label>
      </div>

      <label className="field field--full">
        <span>Request</span>
        <textarea
          name="message"
          required
          rows={4}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Describe the part, quantity and delivery location."
        />
      </label>

      {error && <p className="qform__error">{error}</p>}

      <div className="qform__foot">
        <p className="qform__note mono">Reply within 1 business day · No obligation</p>
        <button type="submit" className="btn btn--solid" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Send request'}
          <ArrowRight />
        </button>
      </div>
    </form>
  )
}

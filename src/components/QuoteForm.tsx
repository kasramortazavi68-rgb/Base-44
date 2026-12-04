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
        `برای ${product} استعلام قیمت دارم؛ لطفاً موجودی، زمان تحویل و هزینه ارسال به شهر من را اعلام کنید.`,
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
        setError(payload.error ?? 'ارسال درخواست انجام نشد. لطفاً دوباره تلاش کنید.')
        setState('error')
        return
      }
      setReference(String(payload.id ?? '').slice(0, 8).toUpperCase())
      setState('sent')
      form.reset()
    } catch {
      setError('ارتباط برقرار نشد. لطفاً دوباره تلاش کنید یا با میز تأمین تماس بگیرید.')
      setState('error')
    }
  }

  if (state === 'sent') {
    return (
      <div className="qform qform--done" role="status">
        <span className="qform__check">
          <Check size={22} />
        </span>
        <h3 className="title title--sm">درخواست دریافت شد</h3>
        <p>
          کارشناس تأمین حداکثر تا یک روز کاری پاسخ می‌دهد. شماره پیگیری شما:{' '}
          <strong>MR-{reference || '00000000'}</strong>
        </p>
        <button type="button" className="text-link" onClick={() => setState('idle')}>
          ارسال درخواست دیگر
        </button>
      </div>
    )
  }

  return (
    <form className={`qform${compact ? ' qform--compact' : ''}`} onSubmit={submit}>
      <div className="qform__grid">
        <label className="field">
          <span>نام و نام خانوادگی</span>
          <input name="name" required autoComplete="name" placeholder="نام کامل" />
        </label>
        <label className="field">
          <span>شرکت / کارگاه</span>
          <input name="company" autoComplete="organization" placeholder="نام شرکت یا تعمیرگاه" />
        </label>
        <label className="field">
          <span>ایمیل</span>
          <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" dir="ltr" />
        </label>
        <label className="field">
          <span>تلفن</span>
          <input name="phone" autoComplete="tel" placeholder="0912 …" dir="ltr" />
        </label>
        <label className="field">
          <span>شماره قطعه یا VIN</span>
          <input name="partNumber" placeholder="شماره OEM یا VIN هفده‌رقمی" />
        </label>
        <label className="field">
          <span>خودرو</span>
          <input name="vehicle" placeholder="برند، مدل، سال ساخت، موتور" />
        </label>
      </div>

      <label className="field field--full">
        <span>درخواست</span>
        <textarea
          name="message"
          required
          rows={4}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="قطعه، تعداد و شهر تحویل را بنویسید."
        />
      </label>

      {error && <p className="qform__error">{error}</p>}

      <div className="qform__foot">
        <p className="qform__note mono">پاسخ در یک روز کاری · بدون تعهد</p>
        <button type="submit" className="btn btn--solid" disabled={state === 'sending'}>
          {state === 'sending' ? 'در حال ارسال…' : 'ارسال درخواست'}
          <ArrowRight />
        </button>
      </div>
    </form>
  )
}

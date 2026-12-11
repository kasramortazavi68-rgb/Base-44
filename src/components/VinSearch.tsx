import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Search } from './Icons'
import { useCopy } from '../i18n/ui'
import './vin-search.css'

export default function VinSearch() {
  const [mode, setMode] = useState<'vin' | 'part'>('vin')
  const [value, setValue] = useState('')
  const navigate = useNavigate()
  const t = useCopy()

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const query = value.trim()
    navigate(`/catalog${query ? `?q=${encodeURIComponent(query)}&mode=${mode}` : ''}`)
  }

  return (
    <div className="searchslot">
      <form className="searchbar" onSubmit={submit} role="search">
        <div className="searchbar__tabs" role="tablist" aria-label={t.search.tabsLabel}>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'vin'}
            className={mode === 'vin' ? 'is-active' : undefined}
            onClick={() => setMode('vin')}
          >
            {t.search.byVin}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'part'}
            className={mode === 'part' ? 'is-active' : undefined}
            onClick={() => setMode('part')}
          >
            {t.search.byPart}
          </button>
        </div>

        <label className="searchbar__field">
          <Search size={18} />
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder={mode === 'vin' ? t.search.vinPlaceholder : t.search.partPlaceholder}
            aria-label={mode === 'vin' ? t.search.vinAria : t.search.partAria}
            maxLength={mode === 'vin' ? 17 : 40}
            autoComplete="off"
            spellCheck={false}
          />
          {mode === 'vin' && <span className="searchbar__count mono">{value.length}/17</span>}
        </label>

        <button type="submit" className="btn btn--solid searchbar__submit">
          {t.search.submit}
          <ArrowRight />
        </button>
      </form>
      <p className="searchbar__note mono">{t.search.note}</p>
    </div>
  )
}

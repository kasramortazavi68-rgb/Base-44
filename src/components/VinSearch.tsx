import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Search } from './Icons'
import { useCopy } from '../i18n/ui'
import './vin-search.css'

export default function VinSearch() {
  const [value, setValue] = useState('')
  const navigate = useNavigate()
  const t = useCopy()

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const query = value.trim()
    navigate(`/catalog${query ? `?q=${encodeURIComponent(query)}` : ''}`)
  }

  return (
    <div className="searchslot">
      <form className="searchbar" onSubmit={submit} role="search">
        <div className="searchbar__tabs" role="tablist" aria-label={t.search.tabsLabel}>
          <button type="button" role="tab" aria-selected className="is-active">
            {t.search.byVin}
          </button>
        </div>

        <label className="searchbar__field">
          <Search size={18} />
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder={t.search.vinPlaceholder}
            aria-label={t.search.vinAria}
            maxLength={17}
            autoComplete="off"
            spellCheck={false}
          />
          <span className="searchbar__count mono">{value.length}/17</span>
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

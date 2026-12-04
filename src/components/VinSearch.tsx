import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Search } from './Icons'
import './vin-search.css'

export default function VinSearch() {
  const [mode, setMode] = useState<'vin' | 'part'>('vin')
  const [value, setValue] = useState('')
  const navigate = useNavigate()

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const query = value.trim()
    navigate(`/catalog${query ? `?q=${encodeURIComponent(query)}&mode=${mode}` : ''}`)
  }

  return (
    <div className="searchslot">
      <form className="searchbar" onSubmit={submit} role="search">
        <div className="searchbar__tabs" role="tablist" aria-label="Search method">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'vin'}
            className={mode === 'vin' ? 'is-active' : undefined}
            onClick={() => setMode('vin')}
          >
            By VIN
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'part'}
            className={mode === 'part' ? 'is-active' : undefined}
            onClick={() => setMode('part')}
          >
            By part number
          </button>
        </div>

        <label className="searchbar__field">
          <Search size={18} />
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder={
              mode === 'vin'
                ? 'Enter a 17-character VIN'
                : 'Enter an OEM or manufacturer part number'
            }
            aria-label={mode === 'vin' ? 'Vehicle identification number' : 'Part number'}
            maxLength={mode === 'vin' ? 17 : 40}
            autoComplete="off"
            spellCheck={false}
          />
          {mode === 'vin' && <span className="searchbar__count mono">{value.length}/17</span>}
        </label>

        <button type="submit" className="btn btn--solid searchbar__submit">
          Find parts
          <ArrowRight />
        </button>
      </form>
      <p className="searchbar__note mono">
        Exact fitment · OEM &amp; aftermarket · Dispatch in 24 hours
      </p>
    </div>
  )
}

import type { ReactNode } from 'react'

/* House-drawn emblem + wordmark lockups for the brand catalogue, so each maker
   carries a real mark instead of initials. One colour: inherits currentColor. */
const emblems: Record<string, ReactNode> = {
  'VERTEX PART': (
    <>
      <path d="M12 2.8 22 21H2Z" />
      <path d="M12 9.2 16.6 18H7.4Z" />
    </>
  ),
  'Kessler Automotive': (
    <>
      <path d="M12 2.5 19.5 5.4v6.3c0 4.6-3.2 7.9-7.5 9.3-4.3-1.4-7.5-4.7-7.5-9.3V5.4Z" />
      <path d="M8.4 9.4h7.2M8.4 13.6h7.2" />
    </>
  ),
  'Aurelio Meccanica': (
    <>
      <circle cx="9" cy="12" r="5.4" />
      <circle cx="15" cy="12" r="5.4" />
    </>
  ),
  Nordwerk: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 5.8 14.8 12 12 18.2 9.2 12Z" />
    </>
  ),
  Valtronic: (
    <>
      <path d="M2.4 12h3.4l2-6.2 3.6 12.4 2.4-6.2h7.8" />
    </>
  ),
  'Hansa Kinetik': (
    <>
      <path d="M7 4.6c3.2 2.6 3.2 12.2 0 14.8" />
      <path d="M12 4.6c3.2 2.6 3.2 12.2 0 14.8" />
      <path d="M17 4.6c3.2 2.6 3.2 12.2 0 14.8" />
    </>
  ),
  'Tsuchiya Precision': (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 1.6v3.2M12 19.2v3.2M1.6 12h3.2M19.2 12h3.2" />
    </>
  ),
  'Anadolu Parts': (
    <>
      <path d="M12 2.6 20.2 7.3v9.4L12 21.4 3.8 16.7V7.3Z" />
      <path d="M7.4 12h9.2" />
    </>
  ),
}

const wordmarks: Record<string, string> = {
  'VERTEX PART': 'VERTEX PART',
  'Kessler Automotive': 'KESSLER',
  'Aurelio Meccanica': 'AURELIO',
  Nordwerk: 'NORDWERK',
  Valtronic: 'VALTRONIC',
  'Hansa Kinetik': 'HANSA',
  'Tsuchiya Precision': 'TSUCHIYA',
  'Anadolu Parts': 'ANADOLU',
}

export default function BrandMark({ name }: { name: string }) {
  return (
    <span className="brandlogo" aria-hidden="true">
      {emblems[name] && (
        <svg
          className="brandlogo__emblem"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {emblems[name]}
        </svg>
      )}
      <span className="brandlogo__word">{wordmarks[name] ?? name}</span>
    </span>
  )
}

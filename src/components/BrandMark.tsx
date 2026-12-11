import type { ReactNode } from 'react'

/* House-drawn emblem for the makers we carry without a supplied logo file;
   every other brand shows its own logo plate. One colour: inherits currentColor. */
const emblems: Record<string, ReactNode> = {
  'VERTEX PART': (
    <>
      <path d="M12 2.8 22 21H2Z" />
      <path d="M12 9.2 16.6 18H7.4Z" />
    </>
  ),
}

export default function BrandMark({ name, logo }: { name: string; logo?: string }) {
  if (logo) {
    return (
      <span className="brandlogo brandlogo--image" aria-hidden="true">
        <img className="brandlogo__img" src={logo} alt="" loading="lazy" />
      </span>
    )
  }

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
      <span className="brandlogo__word">{name}</span>
    </span>
  )
}

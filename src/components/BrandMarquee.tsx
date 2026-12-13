import { useEffect, useRef } from 'react'
import { useCatalog } from '../i18n/content'
import './brand-marquee.css'

/* The plates are 520px wide; the marquee only needs a light strip, so it uses
   the compact webp copies instead of the full-size logos. */
const markSrc = (logo: string) =>
  logo.endsWith('.svg') ? logo : logo.replace('/brand/', '/brand/marquee/').replace(/\.png$/, '.webp')

/* Pixels per second for each row; the second row trails slower and drifts the
   other way, so the two strips cross each other. */
const speeds = [96, 68]

/* Faint drift of the brand marks behind a dark section: decorative only, so
   it is hidden from assistive tech and never takes pointer events. Each row
   holds two identical groups and slides exactly one group width, which keeps
   the loop seamless.

   The drift is driven frame by frame instead of by a CSS keyframe animation:
   a CSS animation on a masked, very wide layer is dropped by some browsers
   (and stopped entirely by the reduced-motion media query), which left the
   strip standing still. */
export default function BrandMarquee() {
  const { brands } = useCatalog()
  const tracks = useRef<(HTMLDivElement | null)[]>([])
  const marks = brands.filter((brand) => brand.logo).map((brand) => markSrc(brand.logo as string))

  useEffect(() => {
    if (!marks.length) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const offsets = [0, 0]
    let frame = 0
    let last = performance.now()

    const step = (now: number) => {
      const delta = Math.min(now - last, 64) / 1000
      last = now
      /* Reduced motion keeps a very slow drift instead of a frozen strip. */
      const factor = reduce.matches ? 0.35 : 1
      tracks.current.forEach((track, row) => {
        const group = track?.firstElementChild as HTMLElement | null
        const width = group?.offsetWidth ?? 0
        if (!track || !width) return
        /* The offset always wraps inside one group width, so the strip never
           runs out and the loop has no end to stop at. */
        offsets[row] = (offsets[row] + speeds[row] * factor * delta) % width
        /* Top row travels right-to-left, bottom row left-to-right: the second
           copy starts a full group earlier and slides back to zero. */
        const shift = row === 0 ? -offsets[row] : offsets[row] - width
        track.style.transform = `translate3d(${shift}px, 0, 0)`
      })
      frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [marks.length])

  if (!marks.length) return null

  return (
    <div className="brandmarquee" aria-hidden="true">
      {[0, 1].map((row) => (
        <div key={row} className={`brandmarquee__row brandmarquee__row--${row + 1}`}>
          <div className="brandmarquee__track" ref={(node) => { tracks.current[row] = node }}>
            {[0, 1].map((copy) => (
              <div key={copy} className="brandmarquee__group">
                {marks.map((src) => (
                  <img key={src} src={src} alt="" />
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

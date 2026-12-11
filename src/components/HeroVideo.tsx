import { useEffect, useRef, useState, type ReactNode } from 'react'

const FRAME_COUNT = 101
const POSTER = '/video/hero-poster.jpg'

const frameSrc = (index: number) => `/hero-frames/f${String(index).padStart(3, '0')}.webp`

/**
 * Scroll-driven cinematic hero.
 * The section is taller than the viewport; a sticky stage holds a canvas.
 * A pre-rendered frame sequence is drawn straight from the scroll progress
 * inside the section, so the film sits exactly where the page is: it runs
 * backwards on the way up, never plays on its own and never eases behind the
 * scroll. Frame 0 is the exploded parts, the last frame is the finished car.
 */
export default function HeroVideo({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const barRef = useRef<HTMLElement | null>(null)
  const drawnRef = useRef(-1)
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(query.matches)
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (reduced) return
    const section = sectionRef.current
    const canvas = canvasRef.current
    if (!section || !canvas) return

    let disposed = false
    let queued = 0

    const frames: HTMLImageElement[] = Array.from({ length: FRAME_COUNT }, () => {
      const image = new Image()
      image.decoding = 'async'
      return image
    })

    /* The highest already-decoded frame at or before the wanted one, so the
       picture only ever advances in order while the rest are still arriving. */
    const pick = (index: number) => {
      for (let i = index; i >= 0; i -= 1) {
        const image = frames[i]
        if (image?.complete && image.naturalWidth) return i
      }
      for (let i = index + 1; i < FRAME_COUNT; i += 1) {
        const image = frames[i]
        if (image?.complete && image.naturalWidth) return i
      }
      return -1
    }

    const draw = (index: number) => {
      const image = frames[index]
      if (!image?.naturalWidth) return
      const context = canvas.getContext('2d')
      if (!context) return
      const ratio = Math.min(2, window.devicePixelRatio || 1)
      const width = Math.round(canvas.clientWidth * ratio)
      const height = Math.round(canvas.clientHeight * ratio)
      if (!width || !height) return
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }
      const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight)
      const drawWidth = image.naturalWidth * scale
      const drawHeight = image.naturalHeight * scale
      // Same framing as the old object-position: 58% 45%.
      const x = (width - drawWidth) * 0.58
      const y = (height - drawHeight) * 0.45
      context.clearRect(0, 0, width, height)
      context.drawImage(image, x, y, drawWidth, drawHeight)
      drawnRef.current = index
    }

    const paint = () => {
      const span = section.offsetHeight - window.innerHeight
      const rect = section.getBoundingClientRect()
      const progress = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`
      const wanted = Math.round(progress * (FRAME_COUNT - 1))
      if (wanted === drawnRef.current) return
      const available = pick(wanted)
      if (available >= 0) draw(available)
    }

    frames.forEach((image, index) => {
      image.addEventListener('load', () => {
        if (!disposed) paint()
      })
      image.src = frameSrc(index)
    })

    const onScroll = () => {
      if (queued) return
      queued = requestAnimationFrame(() => {
        queued = 0
        if (!disposed) paint()
      })
    }

    const onResize = () => {
      drawnRef.current = -1
      paint()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    paint()

    return () => {
      disposed = true
      if (queued) cancelAnimationFrame(queued)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      drawnRef.current = -1
    }
  }, [reduced])

  return (
    <section ref={sectionRef} className={`hero${reduced ? ' hero--static' : ''}`}>
      <div className="hero__stage">
        <div className="hero__media" aria-hidden="true">
          <img className="hero__poster" src={POSTER} alt="" />
          {!reduced && <canvas ref={canvasRef} className="hero__canvas" />}
        </div>
        <div className="hero__scrim" aria-hidden="true" />
        {children}
        <div className="hero__progress" aria-hidden="true">
          <i ref={barRef} />
        </div>
      </div>
    </section>
  )
}

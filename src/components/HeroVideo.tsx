import { useEffect, useRef, useState, type ReactNode } from 'react'

const FRAME_COUNT = 101
const POSTER = '/video/hero-poster.jpg'

/* Frames are fetched around the scroll position instead of all at once, so the
   picture the scroll asks for is always the first one to arrive. */
const LEAD = 14
const TRAIL = 6

const frameSrc = (index: number) => `/hero-frames/f${String(index).padStart(3, '0')}.webp`

/**
 * Scroll-driven cinematic hero.
 * The section is taller than the sticky stage; the stage stays pinned and a
 * canvas shows the assembly frame that belongs to the exact scroll position.
 * Scroll progress is measured against the sticky stage itself, and a frame is
 * only ever painted at or behind that progress — the film can never run ahead
 * of the page, and it walks backwards on the way up.
 */
export default function HeroVideo({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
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
    const stage = stageRef.current
    const canvas = canvasRef.current
    if (!section || !canvas) return

    let disposed = false
    let queued = 0

    const frames: HTMLImageElement[] = Array.from({ length: FRAME_COUNT }, () => {
      const image = new Image()
      image.decoding = 'async'
      return image
    })
    const requested = new Array<boolean>(FRAME_COUNT).fill(false)

    /* The highest already-decoded frame at or before the wanted one. Never
       ahead of it: showing a later frame would decouple the assembly from the
       scroll and make it jump forward on its own. */
    const pick = (index: number) => {
      for (let i = index; i >= 0; i -= 1) {
        const image = frames[i]
        if (image?.complete && image.naturalWidth) return i
      }
      return -1
    }

    const request = (index: number) => {
      if (index < 0 || index >= FRAME_COUNT || requested[index]) return
      requested[index] = true
      frames[index].src = frameSrc(index)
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
      // The pinned distance is the section minus the sticky stage, not minus
      // the window: on mobile the two differ while the browser bar collapses.
      const span = section.offsetHeight - (stage?.offsetHeight ?? window.innerHeight)
      const rect = section.getBoundingClientRect()
      const progress = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`
      const wanted = Math.round(progress * (FRAME_COUNT - 1))
      for (let i = wanted - TRAIL; i <= wanted + LEAD; i += 1) request(i)
      if (wanted === drawnRef.current) return
      const available = pick(wanted)
      if (available >= 0 && available !== drawnRef.current) draw(available)
    }

    frames.forEach((image) => {
      image.addEventListener('load', () => {
        if (disposed) return
        const decoded = image.decode?.()
        if (decoded) decoded.then(() => !disposed && paint()).catch(() => !disposed && paint())
        else paint()
      })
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

    /* Back/forward cache and tab switches restore a page without a scroll
       event; re-read the position so the frame matches the page again. */
    const onShow = () => {
      drawnRef.current = -1
      paint()
    }

    const onVisibility = () => {
      if (!document.hidden) onShow()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('pageshow', onShow)
    document.addEventListener('visibilitychange', onVisibility)
    paint()

    return () => {
      disposed = true
      if (queued) cancelAnimationFrame(queued)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pageshow', onShow)
      document.removeEventListener('visibilitychange', onVisibility)
      drawnRef.current = -1
    }
  }, [reduced])

  return (
    <section ref={sectionRef} className={`hero${reduced ? ' hero--static' : ''}`}>
      <div ref={stageRef} className="hero__stage">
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

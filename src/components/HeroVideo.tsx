import { useEffect, useRef, useState, type ReactNode } from 'react'

const DESKTOP_SRC = '/video/hero-scrub.mp4'
const MOBILE_SRC = '/video/hero-scrub-mobile.mp4'
const POSTER = '/video/hero-poster.jpg'

/**
 * Scroll-driven cinematic hero.
 * The section is taller than the viewport; a sticky stage holds the video.
 * Scroll progress inside the section maps to the video timeline (0 → duration)
 * through a requestAnimationFrame loop. The video never plays on its own.
 */
export default function HeroVideo({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const barRef = useRef<HTMLElement | null>(null)
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [src] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 820px)').matches ? MOBILE_SRC : DESKTOP_SRC,
  )
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(query.matches)
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (reduced) return
    const section = sectionRef.current
    const video = videoRef.current
    if (!section || !video) return

    let duration = 0
    let target = 0
    let current = 0
    let frame = 0
    let onScreen = true

    const paint = () => {
      if (video.readyState < 2) return
      const next = Math.min(current, Math.max(0, duration - 0.04))
      if (Math.abs(video.currentTime - next) > 0.008) video.currentTime = next
    }

    const tick = () => {
      frame = 0
      const diff = target - current
      if (Math.abs(diff) < 0.004) {
        current = target
        paint()
        return
      }
      current += diff * 0.2
      paint()
      frame = requestAnimationFrame(tick)
    }

    const run = () => {
      if (!frame && onScreen) frame = requestAnimationFrame(tick)
    }

    const measure = () => {
      const rect = section.getBoundingClientRect()
      const span = section.offsetHeight - window.innerHeight
      const travelled = span > 0 ? -rect.top / span : 0
      // The film completes at 90% of the track so the final frame holds before the next section.
      const progress = Math.min(1, Math.max(0, travelled / 0.9))
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`
      target = duration ? progress * duration : 0
      run()
    }

    const onMeta = () => {
      duration = Number.isFinite(video.duration) ? video.duration : 0
      measure()
    }

    const observer = new IntersectionObserver(
      (entries) => {
        onScreen = entries[0]?.isIntersecting ?? true
        if (onScreen) measure()
      },
      { threshold: 0 },
    )
    observer.observe(section)

    video.addEventListener('loadedmetadata', onMeta)
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    if (video.readyState >= 1) onMeta()

    return () => {
      observer.disconnect()
      video.removeEventListener('loadedmetadata', onMeta)
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [reduced])

  return (
    <section ref={sectionRef} className={`hero${reduced ? ' hero--static' : ''}`}>
      <div className="hero__stage">
        <div className="hero__media" aria-hidden="true">
          <img className="hero__poster" src={POSTER} alt="" />
          {!reduced && (
            <video
              ref={videoRef}
              className={`hero__video${ready ? ' is-ready' : ''}`}
              src={src}
              poster={POSTER}
              preload="auto"
              muted
              playsInline
              disablePictureInPicture
              tabIndex={-1}
              onLoadedData={() => setReady(true)}
            />
          )}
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

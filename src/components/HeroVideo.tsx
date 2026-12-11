import { useEffect, useRef, useState, type ReactNode } from 'react'

/* Both encodes are all-intra: every frame is a keyframe. A normally encoded
   MP4 keeps one keyframe at the start, so every currentTime write forces the
   decoder to walk forward from frame 0 — that is what makes naive scrubbing
   stutter. All-intra costs bytes but turns each seek into a random access,
   which is exactly what a scroll timeline needs. Encoded with:
   -g 1 -keyint_min 1 -sc_threshold 0, CRF 24 (desktop) / CRF 26 (mobile),
   no audio track, faststart. */
const DESKTOP_SRC = '/video/hero-scrub.mp4'
const MOBILE_SRC = '/video/hero-scrub-mobile.mp4'
const POSTER = '/video/hero-poster.jpg'

/* Ease toward the scroll time, and ignore changes smaller than ~1/120s: below
   the 24fps frame duration, so we never chase sub-frame noise but still land
   on the frame the scroll asks for. The ease gets faster the further the film
   is behind, so a fast flick still catches up within a couple of frames —
   a seek in flight already costs a frame or two on slower phones. */
const SMOOTHING = 0.26
const SMOOTHING_MAX = 0.81
const CATCH_UP = 0.8 // seconds of distance at which the ease is at its fastest
const IDLE = 150 // ms without scrolling before the film settles on its frame
const EPSILON = 0.008

/* Stay a hair clear of duration — some engines paint nothing at exactly the
   end of the stream. */
const END_GUARD = 0.02

const isMobile = () => window.matchMedia('(max-width: 900px)').matches

/**
 * Scroll-driven hero.
 * The section is taller than the sticky stage; the stage stays pinned while
 * the scroll position scrubs the film. The video is never played: it stays
 * paused and only its currentTime is written, once per animation frame, eased
 * toward the time the scroll asks for. Scrolling up walks the film backwards.
 */
export default function HeroVideo({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)
  const barRef = useRef<HTMLElement | null>(null)

  const [src] = useState(() =>
    typeof window === 'undefined' || isMobile() ? MOBILE_SRC : DESKTOP_SRC,
  )
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(query.matches)
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (reduced || failed) return
    const section = sectionRef.current
    const stage = stageRef.current
    const video = videoRef.current
    const content = contentRef.current
    if (!section || !stage || !video) return

    let disposed = false
    let raf = 0
    let last = 0
    let armed = false
    let inputAt = 0 // timestamp of the last scroll, for settling when idle
    let target = 0 // seconds the scroll asks for
    let current = 0 // seconds the film is eased toward
    let shown = -1 // last progress painted

    /* The pinned distance is the section minus the sticky stage, not minus
       the window: on mobile the two differ while the browser bar collapses. */
    function progressOf() {
      const span = Math.max(1, section!.offsetHeight - stage!.offsetHeight)
      const rect = section!.getBoundingClientRect()
      return Math.min(1, Math.max(0, -rect.top / span))
    }

    /* Only compositor properties are written here: no layout is triggered. */
    function paint(progress: number) {
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`
      if (content && !reduced) {
        const fade = Math.min(1, progress / 0.55)
        content.style.opacity = (1 - fade * 0.82).toFixed(3)
        content.style.transform = `translate3d(0, ${(-16 * fade).toFixed(2)}px, 0)`
      }
    }

    function start() {
      if (raf || disposed || !armed) return
      last = 0
      raf = requestAnimationFrame(tick)
    }

    function tick(now: number) {
      raf = 0
      if (disposed) return
      const duration = video!.duration
      if (!Number.isFinite(duration) || duration <= 0) return

      /* The decoder is still resolving the previous seek: hold instead of
         stacking seeks the browser would answer out of order. */
      if (video!.seeking) {
        raf = requestAnimationFrame(tick)
        return
      }

      const dt = last ? Math.min(64, now - last) : 16.7
      last = now

      /* Scrolling has stopped: settle on the exact frame the page is on
         instead of drifting the last few hundredths of a second. */
      if (now - inputAt > IDLE) {
        current = target
      } else {
        // Frame-rate independent ease, faster the further behind the film is.
        const reach = Math.min(1, Math.abs(target - current) / CATCH_UP)
        const base = SMOOTHING + (SMOOTHING_MAX - SMOOTHING) * reach
        const k = 1 - Math.pow(1 - base, dt / 16.7)
        current += (target - current) * k
      }
      if (Math.abs(target - current) < EPSILON) current = target

      if (Math.abs(video!.currentTime - current) > EPSILON / 2) {
        video!.currentTime = current
      }

      if (current !== target || video!.seeking) {
        raf = requestAnimationFrame(tick)
      } else {
        last = 0
      }
    }

    function update() {
      if (disposed) return
      inputAt = performance.now()
      const progress = progressOf()
      if (progress !== shown) {
        paint(progress)
        shown = progress
      }
      const duration = video!.duration
      if (armed && Number.isFinite(duration) && duration > 0) {
        target = Math.min(progress * duration, duration - END_GUARD)
        /* Reduced motion: land on the frame the scroll asks for at once. */
        if (reduced) current = target
        start()
      }
    }

    /* Arm once there is real data to seek in. Until then the poster holds the
       hero, so the film can never jump when the user scrolls during loading. */
    function arm() {
      if (armed || disposed) return
      const duration = video!.duration
      if (!Number.isFinite(duration) || duration <= 0) return
      armed = true
      const progress = progressOf()
      target = Math.min(progress * duration, duration - END_GUARD)
      current = target
      video!.currentTime = current
      paint(progress)
      shown = progress
      setReady(true)
    }

    const onError = () => {
      if (!disposed) setFailed(true)
    }
    /* Back/forward cache, tab switches and bfcache restores return a page
       without a scroll event; re-read the position so the frame matches. */
    const onShow = () => {
      if (document.hidden) return
      if (!armed) arm()
      update()
    }

    video.pause()
    video.addEventListener('loadedmetadata', arm)
    video.addEventListener('loadeddata', arm)
    video.addEventListener('canplay', arm)
    video.addEventListener('canplaythrough', arm)
    video.addEventListener('error', onError)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('pageshow', onShow)
    document.addEventListener('visibilitychange', onShow)

    if (video.readyState >= 2) arm()
    else update()

    return () => {
      disposed = true
      if (raf) cancelAnimationFrame(raf)
      /* A film that dies mid-scroll must not leave the copy faded behind it. */
      if (content) {
        content.style.opacity = ''
        content.style.transform = ''
      }
      if (barRef.current) barRef.current.style.transform = ''
      video.removeEventListener('loadedmetadata', arm)
      video.removeEventListener('loadeddata', arm)
      video.removeEventListener('canplay', arm)
      video.removeEventListener('canplaythrough', arm)
      video.removeEventListener('error', onError)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('pageshow', onShow)
      document.removeEventListener('visibilitychange', onShow)
    }
  }, [reduced, failed])

  /* Only a film that will not load falls back to a still hero. Reduced motion
     keeps the scroll-driven film, but maps it straight to the scroll position
     with no easing and no copy fade: the parts still assemble under the user's
     own scroll, never on their own. */
  const still = failed

  return (
    <section
      ref={sectionRef}
      className={`hero${still ? ' hero--static' : ''}${ready ? ' hero--ready' : ''}`}
    >
      <div ref={stageRef} className="hero__stage">
        <div className="hero__media" aria-hidden="true">
          <img className="hero__poster" src={POSTER} alt="" />
          {!still && (
            <video
              ref={videoRef}
              className="hero__video"
              src={src}
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              tabIndex={-1}
            />
          )}
        </div>
        <div className="hero__scrim" aria-hidden="true" />
        <div ref={contentRef} className="hero__content">
          {children}
        </div>
        <div className={`hero__progress${ready ? '' : ' is-loading'}`} aria-hidden="true">
          <i ref={barRef} />
          <span className="hero__progress-load" />
        </div>
      </div>
    </section>
  )
}

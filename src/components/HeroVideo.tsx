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

/* Ignore writes smaller than ~1/120s: below the 24fps frame duration, so the
   film is never re-seeked for sub-frame noise while still landing on exactly
   the frame the scroll asks for. */
const EPSILON = 0.008

/* Stay a hair clear of duration — some engines paint nothing at exactly the
   end of the stream. */
const END_GUARD = 0.02

const isMobile = () => window.matchMedia('(max-width: 900px)').matches

/**
 * Scroll-driven hero.
 * The section is taller than the sticky stage; the stage stays pinned while
 * the scroll position scrubs the film. The video is never played: it stays
 * paused and its currentTime is set to exactly the time the scroll position
 * maps to, so the frame is proportional to scroll. Scrolling up walks the
 * film backwards.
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
    if (failed) return
    const section = sectionRef.current
    const stage = stageRef.current
    const video = videoRef.current
    const content = contentRef.current
    if (!section || !stage || !video) return

    let disposed = false
    let armed = false
    let pending = -1 // frame the scroll asked for while a seek is in flight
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

    /* One seek at a time: the decoder answers seeks in order, so a frame the
       scroll asks for while a seek is in flight is queued and written when it
       lands, instead of stacking seeks the browser would answer out of order. */
    function seekTo(time: number) {
      if (!armed || disposed) return
      if (video!.seeking) {
        pending = time
        return
      }
      if (Math.abs(video!.currentTime - time) > EPSILON) video!.currentTime = time
    }

    function onSeeked() {
      if (pending < 0) return
      const time = pending
      pending = -1
      seekTo(time)
    }

    function update() {
      if (disposed) return
      const progress = progressOf()
      if (progress !== shown) {
        paint(progress)
        shown = progress
      }
      const duration = video!.duration
      if (!Number.isFinite(duration) || duration <= 0) return
      seekTo(Math.min(progress * duration, duration - END_GUARD))
    }

    /* Arm once there is real data to seek in. Until then the poster holds the
       hero, so the film can never jump when the user scrolls during loading. */
    function arm() {
      if (armed || disposed) return
      const duration = video!.duration
      if (!Number.isFinite(duration) || duration <= 0) return
      armed = true
      const progress = progressOf()
      video!.currentTime = Math.min(progress * duration, duration - END_GUARD)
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
    video.addEventListener('seeked', onSeeked)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('pageshow', onShow)
    document.addEventListener('visibilitychange', onShow)

    if (video.readyState >= 2) arm()
    else update()

    return () => {
      disposed = true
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
      video.removeEventListener('seeked', onSeeked)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('pageshow', onShow)
      document.removeEventListener('visibilitychange', onShow)
    }
  }, [reduced, failed])

  /* Only a film that will not load falls back to a still hero. Reduced motion
     keeps the scroll-driven film — it is user-driven only, it never plays on
     its own — and simply skips the copy fade. */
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

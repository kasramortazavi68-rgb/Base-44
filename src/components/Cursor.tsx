import { useEffect, useRef } from 'react'

/** Champagne cursor: a precise dot with a trailing ring that opens on interactive elements. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    document.documentElement.classList.add('has-cursor')

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const pos = { ...target }
    let frame = 0
    let visible = false

    const onMove = (event: MouseEvent) => {
      target.x = event.clientX
      target.y = event.clientY
      if (!visible) {
        visible = true
        pos.x = target.x
        pos.y = target.y
        dot.current?.classList.add('is-visible')
        ring.current?.classList.add('is-visible')
      }
      const el = event.target as HTMLElement | null
      const interactive = el?.closest('a, button, [data-cursor="hover"]')
      ring.current?.classList.toggle('is-open', Boolean(interactive))
    }

    const onLeave = () => {
      visible = false
      dot.current?.classList.remove('is-visible')
      ring.current?.classList.remove('is-visible')
    }

    const render = () => {
      pos.x += (target.x - pos.x) * 0.16
      pos.y += (target.y - pos.y) * 0.16
      if (dot.current) dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`
      if (ring.current) ring.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      frame = requestAnimationFrame(render)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    frame = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
    </>
  )
}

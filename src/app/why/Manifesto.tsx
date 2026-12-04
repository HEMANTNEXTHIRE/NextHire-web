'use client'

import { useEffect, useRef, useState } from 'react'

/* Four short lines that light up one by one as the reader scrolls through them */
const LINES = ['Don’t wait.', 'Don’t pray.', 'Don’t follow the crowd.', 'Take your search seriously.']

export default function Manifesto() {
  const ref = useRef<HTMLElement>(null)
  const [lit, setLit] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLit(LINES.length)
      return
    }
    const onScroll = () => {
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      /* 0 when the section's top reaches 75% of the screen, 1 when its bottom reaches 60% */
      const p = (vh * 0.75 - r.top) / (r.height - vh * 0.15)
      setLit(Math.max(0, Math.min(LINES.length, Math.ceil(p * LINES.length))))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section ref={ref} className="nh-why__mani" aria-label="Our view">
      <div className="nh-container">
        {LINES.map((l, i) => (
          <p key={l} className={`nh-why__line${i < lit ? ' is-lit' : ''}${i === LINES.length - 1 ? ' is-last' : ''}`}>{l}</p>
        ))}
      </div>
    </section>
  )
}

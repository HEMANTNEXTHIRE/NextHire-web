'use client'

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'

/* A "film": a looped, scripted product demo that plays like a video. One clock drives
   every animated element inside it. It plays only while on screen, pauses on request,
   and shows a still frame (the end of each chapter) to people who prefer less motion.

   <Film length={14000} chapters={[{ at: 0, label: 'Hears the question' }, ...]}>
     {children read the clock with useFilmTime()}
   </Film> */

export type Chapter = { at: number; label: string }

const FilmClock = createContext(0)
export const useFilmTime = () => useContext(FilmClock)

/* For a step list beside the stage: which chapter is on, how far through it, and a jump */
type FilmState = { active: number; progress: number; jump: (i: number) => void; still: boolean }
const FilmStateCtx = createContext<FilmState>({ active: 0, progress: 0, jump: () => {}, still: false })
export const useFilmState = () => useContext(FilmStateCtx)

/* Helpers for scripting: progress of a window, 0 before it and 1 after it */
export const span = (t: number, from: number, to: number) => Math.max(0, Math.min(1, (t - from) / (to - from)))
export const after = (t: number, at: number) => t >= at

export default function Film({
  length,
  chapters,
  className = '',
  label,
  children,
  aside,
  bar = true,
}: {
  length: number
  chapters: Chapter[]
  className?: string
  label: string
  children: ReactNode
  /* Rendered before the stage, with useFilmState() available (a step list) */
  aside?: ReactNode
  /* The chapter bar under the stage */
  bar?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [t, setT] = useState(0)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(false)
  const [still, setStill] = useState(false)
  const clock = useRef(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setStill(true)
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') { setVisible(true); return }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || paused || still) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      clock.current = (clock.current + Math.min(64, now - last)) % length
      last = now
      setT(clock.current)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [visible, paused, still, length])

  /* Still mode: hold the frame just before the next chapter starts */
  const active = chapters.reduce((a, c, i) => (t >= c.at ? i : a), 0)
  const jump = (i: number) => {
    const next = chapters[i + 1]?.at ?? length
    const at = still ? next - 60 : chapters[i].at
    clock.current = at
    setT(at)
  }
  useEffect(() => {
    if (still) { const n = chapters[1]?.at ?? length; clock.current = n - 60; setT(n - 60) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [still])

  const end = chapters[active + 1]?.at ?? length
  const progress = still ? 1 : (t - chapters[active].at) / (end - chapters[active].at)

  return (
    <div ref={ref} className={`nh-film ${className}`} role="group" aria-label={label}>
      <FilmStateCtx.Provider value={{ active, progress, jump, still }}>{aside}</FilmStateCtx.Provider>
      <FilmClock.Provider value={t}>
        <div className="nh-film__stage">{children}</div>
      </FilmClock.Provider>
      {bar && <div className="nh-film__bar">
        {!still && (
          <button type="button" className="nh-film__play" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play' : 'Pause'}>
            {paused ? (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
            )}
          </button>
        )}
        <ol className="nh-film__chapters">
          {chapters.map((c, i) => {
            const end = chapters[i + 1]?.at ?? length
            const p = i < active ? 1 : i > active ? 0 : (t - c.at) / (end - c.at)
            return (
              <li key={c.label} className={i === active ? 'is-on' : ''}>
                <button type="button" onClick={() => jump(i)}>
                  <span className="nh-film__track"><span style={{ transform: `scaleX(${still ? (i <= active ? 1 : 0) : p})` }} /></span>
                  <span className="nh-film__label">{c.label}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>}
    </div>
  )
}

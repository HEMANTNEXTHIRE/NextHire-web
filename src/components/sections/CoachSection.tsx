'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useMotionValueEvent, useScroll } from 'motion/react'
import posthog from 'posthog-js'
import { PhoneSlot } from '@/components/phone/PhoneJourney'

/* Interview Coach. The phone lands as a laptop in the middle of the page, on a Google Meet
   call. Your scroll is the playhead: the interviewer asks, the coach (dark glass, as in the real app)
   listens and writes the answer, then a divider sweeps across to show what the interviewer sees: the
   same call, with nothing on it. */

const APP = 'https://app.nexthireconsulting.com/ai-interview-coach'

const QUESTION = 'Tell me about a time you disagreed with your manager.'
const ANSWER: Array<{ k: 'h' | 'p' | 'li'; t: string }> = [
  { k: 'h', t: 'Say this' },
  { k: 'p', t: 'Sales wanted a big feature two weeks before launch. I showed my manager what it would cost, and offered a simpler fix we could ship that week.' },
  { k: 'h', t: 'How it ended' },
  { k: 'li', t: 'We launched on time' },
  { k: 'li', t: 'We kept the client' },
]
const TOTAL = ANSWER.reduce((n, a) => n + a.t.length, 0)

/* Where each part of the film sits on the scroll (0 to 1) */
const T = { ask: [0.02, 0.2], bar: [0.22, 0.27], write: [0.28, 0.56], wipe: [0.62, 0.8], back: [0.88, 0.97] }
const CHAPTERS = [
  { at: 0.1, label: 'Interviewer asks' },
  { at: 0.25, label: 'It listens' },
  { at: 0.45, label: 'You answer' },
  { at: 0.78, label: 'Only you see it' },
]


const span = (p: number, [a, b]: number[]) => Math.min(1, Math.max(0, (p - a) / (b - a)))
const ease = (k: number) => k * k * (3 - 2 * k)

const Apple = () => (
  <svg width="14" height="16" viewBox="0 0 17 20" fill="currentColor" aria-hidden="true"><path d="M15.5 14.8c-.4.9-.6 1.2-1.1 2-.7 1-1.7 2.3-2.9 2.3-1.1 0-1.4-.7-2.9-.7-1.5 0-1.9.7-3 .7-1.2 0-2.1-1.1-2.9-2.2C1.1 14.6.5 11.5 1.5 9.4c.7-1.4 2-2.3 3.3-2.3 1.3 0 2.1.7 3.1.7 1 0 1.7-.7 3.1-.7 1.2 0 2.4.7 3.1 1.8-2.7 1.5-2.3 5.4.4 6.6zM11.3 5c.6-.7 1-1.7.9-2.7-1 .1-2.1.7-2.7 1.5-.6.7-1.1 1.7-.9 2.7 1 0 2.1-.6 2.7-1.5z" /></svg>
)
const Windows = () => (
  <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M0 2.8 8.2 1.7v7.9H0zM9.2 1.5 20 0v9.6H9.2zM0 10.4h8.2v7.9L0 17.2zM9.2 10.4H20V20l-10.8-1.5z" /></svg>
)

/* ── Meet, laid out at 960×600 ───────────────────────────── */

const I = {
  mic: <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3" />,
  cam: <><rect x="3" y="7" width="12" height="10" rx="2" /><path d="m15 11 6-3v8l-6-3" /></>,
  share: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M12 14V8M9 10.5 12 7.5l3 3M8 21h8" /></>,
  end: <path d="M3 14c5-5 13-5 18 0l-2.5 2.5-3-1.5v-2.5a10 10 0 0 0-7 0V15l-3 1.5z" />,
}
const Ico = ({ d }: { d: React.ReactNode }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
)

function Call({ asking, caption, sharing }: { asking: boolean; caption: string; sharing: boolean }) {
  return (
    <div className="nh-ic__meet">
      <span className="nh-ic__top nh-ic__glass"><i />Interview</span>
      <div className="nh-ic__tile nh-ic__glass">
        <span className={`nh-ic__orb${asking ? ' is-talking' : ''}`} />
        <span className="nh-ic__who">Interviewer</span>
      </div>
      <div className="nh-ic__self nh-ic__glass">
        <span className="nh-ic__orb" />
        <span>You</span>
      </div>
      <div className={`nh-ic__cc${caption ? ' is-on' : ''}`}>
        <b>Interviewer</b>
        <span>{caption}</span>
      </div>
      <div className="nh-ic__ctrls nh-ic__glass">
        <i><Ico d={I.mic} /></i>
        <i><Ico d={I.cam} /></i>
        <i className={sharing ? 'is-share' : ''}><Ico d={I.share} /></i>
        <i className="nh-ic__end"><Ico d={I.end} /></i>
      </div>
    </div>
  )
}

function Coach({ chars, open, listening }: { chars: number; open: number; listening: boolean }) {
  let left = chars
  return (
    <div className="nh-ic__coach" style={{ opacity: open < 1 ? open : undefined, visibility: open > 0 ? 'visible' : 'hidden', transform: `translate(-50%, ${(1 - open) * -18}px) scale(${0.96 + open * 0.04})` }}>
      <div className="nh-ic__pill">
        <span className={`nh-ic__listen${listening ? ' is-on' : ''}`}><i />{listening ? 'Listening' : 'Ready'}</span>
        <span className="nh-ic__sep" />
        <span>Ask AI <kbd>⌘</kbd><kbd>↵</kbd></span>
        <span className="nh-ic__sep" />
        <span>Hide <kbd>⌘</kbd><kbd>\</kbd></span>
      </div>
      <div className="nh-ic__panel" style={{ opacity: chars > 0 ? 1 : 0 }}>
        <div className="nh-ic__phead"><span className="is-on">AI Response</span><span>Transcript</span><em>Claude Sonnet</em></div>
        <div className="nh-ic__pbody">
          {ANSWER.map((a, i) => {
            const n = Math.max(0, Math.min(a.t.length, left))
            left -= a.t.length
            if (n === 0) return null
            const txt = a.t.slice(0, n)
            if (a.k === 'h') return <h4 key={i}>{txt}</h4>
            return <p key={i} className={a.k === 'li' ? 'nh-ic__li' : ''}>{txt}</p>
          })}
          {chars > 0 && chars < TOTAL && <span className="nh-ic__caret" />}
        </div>
      </div>
    </div>
  )
}

function Screen({ p }: { p: number }) {
  const ask = span(p, T.ask)
  const caption = ask > 0 ? QUESTION.slice(0, Math.round(ease(ask) * QUESTION.length)) : ''
  const open = ease(span(p, T.bar))
  const chars = Math.round(span(p, T.write) * TOTAL)
  /* The divider: comes in from the right edge, holds at the middle, goes back out */
  const wipe = ease(span(p, T.wipe)) * 0.5 - ease(span(p, T.back)) * 0.5
  const split = 100 - wipe * 100 // % from the left where "what they see" begins
  const sharing = wipe > 0.01

  return (
    <div className="nh-ic">
      <Call asking={ask > 0 && ask < 1} caption={caption} sharing={sharing} />
      <Coach chars={chars} open={open} listening={ask > 0.2} />
      {sharing && (
        <>
          <div className="nh-ic__hers" style={{ clipPath: `inset(0 0 0 ${split}%)` }} aria-hidden="true">
            <Call asking={false} caption={caption} sharing />
          </div>
          <span className="nh-ic__divider" style={{ left: `${split}%` }}><i /></span>
          <span className="nh-ic__tag nh-ic__tag--l" style={{ opacity: Math.min(1, wipe * 6) }}>What you see</span>
          <span className="nh-ic__tag nh-ic__tag--r" style={{ opacity: Math.min(1, wipe * 6), left: `calc(${split}% + 16px)` }}>What they see</span>
        </>
      )}
    </div>
  )
}

/* ── Section ─────────────────────────────────────────────── */

export default function CoachSection() {
  const ref = useRef<HTMLElement>(null)
  const [p, setP] = useState(0)
  const [width, setWidth] = useState(900)
  const seen = useRef(-1)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setP(v)
    const c = CHAPTERS.filter((x) => v >= x.at - 0.08).length
    if (c > seen.current) { seen.current = c; posthog.capture('Coach Chapter Viewed', { chapter: c }) }
  })

  useEffect(() => {
    const fit = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      if (w < 900) setWidth(w - 32)
      else setWidth(Math.min(980, w - 160, (h - 64 - 190 - 150) / 0.6355))
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  const jump = (at: number) => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * at, behavior: 'smooth' })
  }

  const fill = Math.min(1, p / 0.97)

  return (
    <section id="home-coach" ref={ref} className="nh-ic-sec" aria-labelledby="coach-title">
      <div className="nh-ic-sec__sticky">
        <div className="nh-container nh-ic-sec__inner">
          <header className="nh-ic-sec__head">
            <div>
              <p className="nh-ic-sec__kicker">Interview Coach</p>
              <h2 id="coach-title" className="nh-ic-sec__title">Never freeze in<br /><span>an interview again.</span></h2>
            </div>
            <div className="nh-ic-sec__aside">
              <p>It listens to the call and puts the answer on your screen. Only you can see it. Works with Zoom, Meet and Teams.</p>
              <div className="nh-ic-sec__cta">
                <a href={APP} target="_blank" rel="noopener noreferrer" className="nh-btn nh-btn--primary" onClick={() => posthog.capture('Coach CTA Clicked', { platform: 'mac' })}><Apple /> Mac</a>
                <a href={APP} target="_blank" rel="noopener noreferrer" className="nh-btn nh-btn--secondary" onClick={() => posthog.capture('Coach CTA Clicked', { platform: 'windows' })}><Windows /> Windows</a>
              </div>
            </div>
          </header>

          <PhoneSlot id="coach" order={3} scale={1} kind="laptop" width={width} pin={ref} className="nh-ic-sec__laptop">
            <Screen p={p} />
          </PhoneSlot>

            <div className="nh-ic-sec__timeline" role="tablist" aria-label="Interview Coach, step by step">
              <span className="nh-ic-sec__track"><i style={{ transform: `scaleX(${fill})` }} /></span>
              {CHAPTERS.map((c, i) => {
                const on = p >= c.at - 0.08 && (i === CHAPTERS.length - 1 || p < CHAPTERS[i + 1].at - 0.08)
                return (
                  <button key={c.label} type="button" role="tab" aria-selected={on} className={on ? 'is-on' : p >= c.at - 0.08 ? 'is-past' : ''} onClick={() => jump(c.at)}>
                    {c.label}
                  </button>
                )
              })}
            </div>
        </div>
      </div>
    </section>
  )
}

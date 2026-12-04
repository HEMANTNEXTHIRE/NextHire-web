'use client'

import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import posthog from 'posthog-js'
import { PhoneSlot } from '@/components/phone/PhoneJourney'
import GmailLogo from '@/components/brand/GmailLogo'

/* "Be honest." One sentence at a time, paced by your scroll. The phone beside it is your
   inbox: you apply, you wait, the inbox stays empty, the screen goes dark on the question
   that matters, then it lights up with replies. One idea per screen. */

const APP_URL = 'https://app.nexthireconsulting.com'

const BEATS: Array<{ a: string; b?: string }> = [
  { a: 'You open a job portal.', b: 'You click apply.' },
  { a: 'Then you wait.' },
  { a: 'And pray it pays more', b: 'than your friend’s job.' },
  { a: 'The thing that puts food on your table.', b: 'Left to luck?' },
  { a: 'Stop waiting.', b: 'Start hearing back.' },
]

const REPLIES = [
  { who: 'Priya Sharma', co: 'Razorpay', logo: 'razorpay', line: 'Are you free for a call on Thursday?' },
  { who: 'James Ortiz', co: 'Wise', logo: 'wise', line: 'Loved your background. Next week?' },
  { who: 'Ananya Rao', co: 'PhonePe', logo: 'phonepe', line: 'Sharing a slot with our hiring manager.' },
  { who: 'Sam Lee', co: 'Stripe', logo: 'stripe', line: 'Thanks for reaching out. Let’s talk.' },
]

/* ── The phone ───────────────────────────────────────────── */

function Applied() {
  return (
    <div className="nh-hon__portal">
      <p className="nh-hon__ptitle">My applications</p>
      {['Product Manager', 'Senior Product Manager', 'Product Lead', 'Product Manager, Growth'].map((r, i) => (
        <div key={r} className="nh-hon__prow" style={{ animationDelay: `${i * 120}ms` }}>
          <span className="nh-hon__pbox" />
          <span className="nh-hon__ptext"><b>{r}</b><i>Applied · 1 of 2,000+ applicants</i></span>
        </div>
      ))}
    </div>
  )
}

function Waiting({ day }: { day: number }) {
  return (
    <div className="nh-hon__inbox">
      <div className="nh-hon__ihead"><GmailLogo width={20} /><b>Inbox</b><i>Day {day}</i></div>
      <div className="nh-hon__empty">
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2" /><path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z" /></svg>
        <p>No new messages</p>
      </div>
    </div>
  )
}

function Replies() {
  return (
    <div className="nh-hon__inbox">
      <div className="nh-hon__ihead"><GmailLogo width={20} /><b>Inbox</b><i className="nh-hon__new">4 new</i></div>
      <ul className="nh-hon__list">
        {REPLIES.map((r, i) => (
          <motion.li key={r.who} initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.35, type: 'spring', stiffness: 380, damping: 32 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/company-logos/${r.logo}.png`} alt="" width={34} height={34} />
            <span><b>{r.who}</b><em>{r.co}</em><i>{r.line}</i></span>
            <s aria-hidden="true" />
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

function Screen({ beat, day }: { beat: number; day: number }) {
  const key = beat === 0 ? 'applied' : beat <= 2 ? 'wait' : beat === 3 ? 'dark' : 'replies'
  return (
    <div className="nh-phone__view nh-hon__screen">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={key} className="nh-hon__layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: key === 'dark' ? 0.7 : 0.35 }}>
          {key === 'applied' && <Applied />}
          {key === 'wait' && <Waiting day={day} />}
          {key === 'dark' && <div className="nh-hon__off" />}
          {key === 'replies' && <Replies />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/* ── Section ─────────────────────────────────────────────── */

export default function BeHonest() {
  const ref = useRef<HTMLElement>(null)
  const [beat, setBeat] = useState(0)
  const [day, setDay] = useState(1)
  const [scale, setScale] = useState(0.9)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setBeat(Math.min(BEATS.length - 1, Math.max(0, Math.floor(p * BEATS.length))))
    /* While you wait, the days pass with your scroll */
    const w = (p * BEATS.length - 1) / 2
    setDay(w <= 0 ? 1 : Math.min(41, 1 + Math.round(w * 40)))
  })

  useEffect(() => {
    posthog.capture('Be Honest Beat Viewed', { beat: beat + 1 })
  }, [beat])

  useEffect(() => {
    const fit = () => {
      const phone = window.innerWidth < 900
      const room = window.innerHeight - (phone ? 300 : 170)
      setScale(Math.max(0.5, Math.min(0.96, room / 640)))
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  const b = BEATS[beat]
  const last = beat === BEATS.length - 1
  const dark = beat === 3

  return (
    <section
      id="home-honest"
      ref={ref}
      className={`nh-hon${dark ? ' is-dark' : ''}`}
      style={{ '--beats': BEATS.length } as React.CSSProperties}
      aria-labelledby="hon-title"
    >
      <h2 id="hon-title" className="nh-hon__sr">Be honest: the thing that puts food on your table should not be left to luck.</h2>
      <div className="nh-hon__sticky">
        <div className="nh-container nh-hon__grid">
          <div className="nh-hon__copy">
            <p className="nh-hon__kicker">Be honest</p>
            <div className="nh-hon__line" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={beat}
                  initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  {b.a}
                  {b.b && <span>{b.b}</span>}
                </motion.p>
              </AnimatePresence>
            </div>
            <div className={`nh-hon__cta${last ? ' is-on' : ''}`}>
              <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="nh-btn nh-btn--primary nh-btn--lg" tabIndex={last ? 0 : -1} onClick={() => posthog.capture('Be Honest CTA Clicked')}>
                Let NextHire handle it
              </a>
            </div>
            <ol className="nh-hon__dots" aria-hidden="true">
              {BEATS.map((_, i) => <li key={i} className={i === beat ? 'is-on' : i < beat ? 'is-past' : ''} />)}
            </ol>
          </div>

          <PhoneSlot id="search" order={1} scale={scale} pin={ref} className="nh-hon__phone">
            <Screen beat={beat} day={day} />
          </PhoneSlot>
        </div>
      </div>
    </section>
  )
}

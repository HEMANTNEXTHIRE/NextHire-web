'use client'

import React, { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import posthog from 'posthog-js'

/* Why NextHire, as one dive. The stage is a sea: job boards float at the surface, crowded.
   Your scroll takes the camera down, past the waterline to company career sites, then deeper
   to the people who hire. At the bottom NextHire lights them up: applied, emailed. */

const APP_URL = 'https://app.nexthireconsulting.com'

const BEATS = [
  { a: 'Most jobs never', b: 'reach a job board.', d: 'Job boards are where everyone looks. The same listings, the same crowd.' },
  { a: 'They sit on company', b: 'career sites.', d: 'Posted in the hiring systems companies use. Many never make it to a board.' },
  { a: 'Some are never', b: 'posted at all.', d: 'They go to whoever reached the hiring manager first.' },
  { a: 'NextHire goes', b: 'down here for you.', d: 'It finds these jobs, applies for you, and emails the people hiring from your Gmail.' },
]

const PORTAL = ['Product Manager', 'Senior Product Manager', 'Product Lead']

const CAREERS = [
  { co: 'Razorpay', logo: 'razorpay', ats: 'workday', role: 'Product Manager, Payments' },
  { co: 'Wise', logo: 'wise', ats: 'greenhouse', role: 'Product Manager, Cards' },
  { co: 'Stripe', logo: 'stripe', ats: 'lever', role: 'Product Lead, Billing' },
  { co: 'PhonePe', logo: 'phonepe', ats: 'ashby', role: 'Senior PM, Lending' },
  { co: 'Plaid', logo: 'plaid', ats: 'smartrecruiters', role: 'Product Manager, Data' },
  { co: 'Revolut', logo: 'revolut', ats: 'workable', role: 'Product Owner, Savings' },
]

const PEOPLE = [
  { i: 'HM', role: 'Hiring manager', co: 'Razorpay', tint: '#e4f0eb' },
  { i: 'TR', role: 'Talent partner', co: 'Wise', tint: '#e4eefc' },
  { i: 'HP', role: 'Head of Product', co: 'Stripe', tint: '#fdf0de' },
  { i: 'RL', role: 'Recruiting lead', co: 'PhonePe', tint: '#ece8fb' },
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (k: number) => k * k * (3 - 2 * k)
const span = (p: number, a: number, b: number) => smooth(clamp((p - a) / (b - a)))

const Check = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
)

export default function WhyDive() {
  const ref = useRef<HTMLElement>(null)
  const [p, setP] = useState(0)
  const seen = useRef(-1)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setP(v)
    const b = beatOf(v)
    if (b > seen.current) { seen.current = b; posthog.capture('Why Dive Beat Viewed', { beat: b + 1 }) }
  })

  const beat = beatOf(p)
  const b = BEATS[beat]
  /* Camera depth: 0 = surface, 0.5 = career sites, 1 = the people */
  const depth = span(p, 0.16, 0.36) * 0.5 + span(p, 0.5, 0.68) * 0.5
  const lit = span(p, 0.74, 0.94) // NextHire at work
  const applied = Math.round(lit * CAREERS.length)
  const emailed = Math.round(clamp((lit - 0.2) / 0.8) * PEOPLE.length)

  return (
    <section ref={ref} className="nh-dive" aria-labelledby="why-title">
      <h1 id="why-title" className="nh-why__sr">Most jobs never reach a job board. NextHire finds them on company career sites, applies for you and emails the people hiring.</h1>
      <div className="nh-dive__sticky">
        <div className="nh-container nh-dive__inner">
          <header className="nh-dive__cap" aria-live="polite">
            <p className="nh-sh__kicker">Why NextHire</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={beat}
                initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="nh-dive__title">{b.a}<span>{b.b}</span></p>
                <p className="nh-dive__sub">{b.d}</p>
                {beat === 3 && (
                  <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="nh-btn nh-btn--primary nh-dive__go" onClick={() => posthog.capture('Why Dive CTA Clicked')}>
                    Start free
                  </a>
                )}
              </motion.div>
            </AnimatePresence>
          </header>

          <div className="nh-dive__stage" aria-hidden="true">
            <div className="nh-dive__world" style={{ transform: `translate3d(0, ${-depth * 66.6667}%, 0)` }}>
              {/* The surface: job boards, crowded */}
              <div className="nh-dive__surface">
                {PORTAL.map((r, i) => (
                  <div key={r} className="nh-dive__portal" style={{ animationDelay: `${i * -1.6}s` }}>
                    <span className="nh-dive__pbox" />
                    <span className="nh-dive__ptext"><b>{r}</b><i>Job board listing</i></span>
                    <span className="nh-dive__crowd">
                      {[0, 1, 2, 3].map((k) => <i key={k} />)}
                      <em>2,000+ applied</em>
                    </span>
                  </div>
                ))}
              </div>

              <div className="nh-dive__water"><span>Where most people stop looking</span></div>

              {/* Below: company career sites */}
              <div className="nh-dive__careers">
                {CAREERS.map((c, i) => (
                  <div key={c.co} className={`nh-dive__job${i < applied ? ' is-done' : ''}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="nh-dive__logo" src={`/company-logos/${c.logo}.png`} alt="" width={36} height={36} />
                    <span className="nh-dive__jtext"><b>{c.role}</b><i>{c.co} careers</i></span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="nh-dive__ats" src={`/logos/integrations/${c.ats}.png`} alt="" width={18} height={18} />
                    <span className="nh-dive__badge"><Check />Applied</span>
                  </div>
                ))}
              </div>

              {/* Deeper: the people who hire */}
              <div className="nh-dive__people">
                {PEOPLE.map((m, i) => (
                  <div key={m.role} className={`nh-dive__person${i < emailed ? ' is-done' : ''}`}>
                    <span className="nh-dive__avatar" style={{ background: m.tint }}>{m.i}</span>
                    <span className="nh-dive__ptext2"><b>{m.role}</b><i>{m.co}</i></span>
                    <span className="nh-dive__mail">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/logos/integrations/gmail.png" alt="" width={14} height={14} />Emailed
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* NextHire at work, once you reach the bottom */}
            <div className="nh-dive__bar" style={{ opacity: lit > 0 ? 1 : 0, transform: `translate(-50%, ${(1 - Math.min(1, lit * 4)) * 16}px)` }}>
              <span className="nh-dive__dot" />
              <b>NextHire</b>
              <span>{applied} applied</span>
              <span>{emailed} emailed</span>
            </div>

            <div className={`nh-dive__depth${depth < 0.3 ? ' is-light' : ''}`}>
              {['Surface', 'Career sites', 'People'].map((l, i) => (
                <span key={l} className={Math.round(depth * 2) === i ? 'is-on' : ''}>{l}</span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

function beatOf(p: number) {
  return p < 0.24 ? 0 : p < 0.48 ? 1 : p < 0.72 ? 2 : 3
}

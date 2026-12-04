'use client'

import posthog from 'posthog-js'
import { AnimatePresence, motion } from 'motion/react'
import Film, { span, useFilmState, useFilmTime } from '@/components/film/Film'
import { PhoneSlot } from '@/components/phone/PhoneJourney'

/* "Be honest." Two acts, in step with the phone. Today: the reader's own routine, one
   line at a time (open a portal, upload, apply, wait, pray), then the question: the thing
   that puts food on your table, left to luck? The phone shows that week in Screen Time.
   With NextHire: the same chores ticked off, the week shrinks to minutes of swiping, and
   the invites come in. Aarav is the demo person used across the page. */

const LENGTH = 19000
const SWITCH = 11000
const CHAPTERS = [
  { at: 0, label: 'Today' },
  { at: SWITCH, label: 'With NextHire' },
]

/* Act one: the reader's own routine, one line at a time, then the question */
const ROUTINE = [
  'You open a job portal.',
  'Upload your profile.',
  'Click apply.',
  'Then you wait.',
  'And pray it pays more than your friend’s job. Or your manager’s.',
]

/* Act two: the same chores, handled */
const CHORES = [
  'Finding the right roles',
  'Tailoring your resume',
  'Filling the same forms',
  'Finding who to email',
  'Sending the follow ups',
]

/* Minutes in Aarav's week, per chore. Shown as Screen Time bars. */
const BARS = [
  { label: 'Job sites', min: 310, color: '#5fa89e' },
  { label: 'Application forms', min: 220, color: '#2e7d4f' },
  { label: 'Resume edits', min: 150, color: '#8cc5b9' },
  { label: 'Finding emails', min: 110, color: '#1a3338' },
  { label: 'Following up', min: 70, color: '#c8dfd6' },
]
const TODAY = BARS.reduce((n, b) => n + b.min, 0) // 860 = 14h 20m
const WITH = 15

const INVITES = ['razorpay', 'wise', 'stripe', 'phonepe', 'plaid', 'revolut']

const fmt = (m: number) => {
  const h = Math.floor(m / 60)
  const r = Math.round(m % 60)
  return h ? `${h}h ${r}m` : `${r}m`
}

function Side() {
  const { active, progress, jump, still } = useFilmState()
  const today = active === 0
  /* Today: one routine line every ~1.1s, then the question lands */
  const lines = still ? ROUTINE.length : Math.min(ROUTINE.length, Math.floor((progress * SWITCH) / 1050) + 1)
  const asked = still || progress * SWITCH > 6000

  return (
    <div className="nh-co__side nh-ys2">
      <p className="nh-sh__kicker">Be honest</p>
      <h2 id="ys-title" className="nh-ys__sr">The thing that puts food on your table deserves better than luck.</h2>

      <div className="nh-ys__stage">
        <AnimatePresence mode="wait" initial={false}>
          {today ? (
            <motion.div key="today" className="nh-ys__act" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}>
              <p className="nh-ys__lead">Right now, your job hunt looks like this.</p>
              <ol className="nh-ys__routine">
                {ROUTINE.map((l, i) => (
                  <li key={l} className={i < lines ? (i === lines - 1 && !asked ? 'is-now' : 'is-past') : ''}>{l}</li>
                ))}
              </ol>
              <p className={`nh-ys__ask${asked ? ' is-on' : ''}`} aria-hidden={!asked}>
                The thing that puts food on your table. <span>Left to luck?</span>
              </p>
            </motion.div>
          ) : (
            <motion.div key="with" className="nh-ys__act" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}>
              <p className="nh-ys__big">Stop waiting and praying. <span>Start landing interviews.</span></p>
              <ul className="nh-ys__chores">
                {CHORES.map((c, i) => {
                  const done = still || progress > (i + 0.6) / (CHORES.length + 2.5)
                  return (
                    <li key={c} className={done ? 'is-done' : ''}>
                      <span className="nh-ys__tick" aria-hidden="true">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
                      </span>
                      <span className="nh-ys__chore">{c}</span>
                      <span className="nh-ys__for">Done for you</span>
                    </li>
                  )
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="nh-ys__foot">
        <div className="nh-ys__switch" role="tablist" aria-label="Compare">
          {CHAPTERS.map((c, i) => (
            <button key={c.label} type="button" role="tab" aria-selected={active === i} className={active === i ? 'is-on' : ''} onClick={() => { jump(i); posthog.capture('Your Search Switched', { to: c.label }) }}>
              {c.label}
            </button>
          ))}
        </div>
        <a href="https://app.nexthireconsulting.com" target="_blank" rel="noopener noreferrer" className="nh-btn nh-btn--primary" onClick={() => posthog.capture('Your Search CTA Clicked')}>
          Let NextHire handle it
        </a>
      </div>
    </div>
  )
}

function Screen() {
  const t = useFilmTime()
  const grow = span(t, 300, 2600)
  const shrink = span(t, SWITCH + 200, SWITCH + 1600)
  const on = t >= SWITCH
  const total = on ? TODAY - (TODAY - WITH) * shrink : TODAY * grow
  const invites = on ? Math.min(INVITES.length, Math.max(0, Math.floor((t - SWITCH - 1900) / 450) + 1)) : 0

  return (
    <div className="nh-st">
      <div className="nh-st__nav"><span>‹ Settings</span><b>Screen Time</b><span /></div>
      <p className="nh-st__who">Aarav’s job search · This week</p>
      <p className="nh-st__total">{fmt(total)}</p>
      <div className="nh-st__chart" aria-hidden="true">
        {BARS.map((b, i) => (
          <i key={b.label} style={{ flexGrow: Math.max(0.0001, b.min * (on ? 1 - shrink : grow)), background: b.color, transitionDelay: `${i * 40}ms` }} />
        ))}
        <i className="nh-st__nh" style={{ flexGrow: on ? WITH * 6 * shrink : 0.0001 }} />
      </div>
      <ul className="nh-st__rows">
        {BARS.map((b) => (
          <li key={b.label} className={on && shrink > 0.6 ? 'is-gone' : ''}>
            <span className="nh-st__dot" style={{ background: b.color }} />
            <span className="nh-st__lab">{b.label}</span>
            <span className="nh-st__val">{fmt(b.min * (on ? 1 - shrink : grow))}</span>
          </li>
        ))}
        <li className={`nh-st__nhrow${on && shrink > 0.5 ? ' is-on' : ''}`}>
          <span className="nh-st__dot nh-st__dot--nh" />
          <span className="nh-st__lab">Swiping in NextHire</span>
          <span className="nh-st__val">{fmt(WITH * shrink)}</span>
        </li>
      </ul>
      <div className={`nh-st__result${on ? ' is-good' : ''}`}>
        <span className="nh-st__rlab">{on ? 'Interview invites' : 'Replies'}</span>
        <span className="nh-st__rnum">{on ? invites : 2}</span>
        <span className="nh-st__logos">
          {on && INVITES.slice(0, invites).map((l) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={l} src={`/company-logos/${l}.png`} alt="" width={22} height={22} />
          ))}
        </span>
      </div>
    </div>
  )
}

export default function YourSearch() {
  return (
    <section id="home-search" className="nh-sec" aria-labelledby="ys-title">
      <div className="nh-container">
        <Film length={LENGTH} chapters={CHAPTERS} bar={false} className="nh-film--split nh-film--phone" label="A week of job searching, before and after NextHire" aside={<Side />}>
          <PhoneSlot id="search" order={1} scale={0.86}>
            <div className="nh-phone__view"><Screen /></div>
          </PhoneSlot>
        </Film>
      </div>
    </section>
  )
}

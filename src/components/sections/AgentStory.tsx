'use client'
import React, { useEffect, useRef, useState } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react'
import posthog from 'posthog-js'
import {
  AppTabBar, AppTopBar, Avatar, LogoTile, MatchPill,
} from '@/components/phone/AppPhone'
import { TINT } from '@/components/phone/appTokens'
import SwipeDeck from '@/components/phone/SwipeDeck'
import { COMPANIES, JOBS, PEOPLE, PERSONA } from '@/components/phone/demoData'
import GmailLogo from '@/components/brand/GmailLogo'
import { PhoneSlot } from '@/components/phone/PhoneJourney'

const APP_URL = 'https://app.nexthireconsulting.com'

/* One story, one phone, five steps. Each screen copies the real mobile app, and
   every caption is something the app does today (checked against the app's code):
   jobs from company career sites ranked by match, the one-by-one deck, forms
   filled on the company's own site with an honestly tailored resume and a stop to ask
   when only you know the answer, the Recruiter Email Agent (companies → people →
   email from your Gmail, resume attached) and up to 3 free follow-ups that stop on a reply. */
const STEPS = [
  {
    verb: 'Finds.',
    title: 'Every open job, ranked for you.',
    body: 'NextHire reads jobs straight from company career sites, and scores each one against your profile.',
  },
  {
    verb: 'You swipe.',
    title: 'Right to apply. Left to skip.',
    body: 'One card at a time, best match first. Changed your mind? Undo.',
  },
  {
    verb: 'Applies.',
    title: 'It fills in the form for you.',
    body: 'On the company’s own hiring site, with your resume tailored to the job. If a form asks something only you know, it stops and asks.',
  },
  {
    verb: 'Emails.',
    title: 'Swipe right on a company. It emails the people hiring.',
    body: 'Pick who to reach, like recruiters and HR. It writes to them from your own Gmail, with your resume attached.',
  },
  {
    verb: 'Follows up.',
    title: 'Replies land in your inbox.',
    body: 'Up to three follow-ups, free, that stop the moment someone writes back. Every reply is sorted: interested, a question, not now.',
  },
  {
    verb: 'Interviews.',
    title: 'Then the interviews come in.',
    body: 'Replies turn into invites, straight to your Gmail. You just show up.',
  },
] as const

/* ─────────────────────────── 1. Finds ─────────────────────────── */

function FindsScreen() {
  return (
    <>
      <AppTopBar search="Job title, skill or company" action="applied" label="Applied" />
      <div className="nh-app__body">
        <div className="nh-app__count">Showing 40 of 542,211 matching</div>
        <ul className="nh-minis">
          {JOBS.slice(0, 4).map((j, k) => (
            <li key={j.id} className="nh-mini" style={{ background: TINT[j.tint], animationDelay: `${0.1 + k * 0.14}s` }}>
              <div className="nh-mini__row">
                <LogoTile logo={j.logo} size={26} />
                <span className="nh-mini__co">{j.company}</span>
                <MatchPill value={j.match} soft={k > 0} />
              </div>
              <div className="nh-mini__title">{j.title}</div>
              <div className="nh-mini__meta">{j.meta.split(' · ')[0]}</div>
            </li>
          ))}
        </ul>
      </div>
      <AppTabBar active="apply" />
    </>
  )
}

/* ─────────────────────────── 2. You swipe ─────────────────────────── */

function SwipeScreen() {
  const [picked, setPicked] = useState(0)
  return (
    <>
      <AppTopBar search="Job title, skill or company" action="applied" label="Applied" badge={picked ? String(picked) : undefined} />
      <div className="nh-app__body nh-app__body--deck">
        <SwipeDeck kind="job" items={JOBS} onPick={(n) => setPicked(n)} />
      </div>
      <AppTabBar active="apply" />
    </>
  )
}

/* ─────────────────────────── 3. Applies ─────────────────────────── */

const RUNS = [
  { logo: 'razorpay', title: 'Senior Product Manager, Payments', company: 'Razorpay' },
  { logo: 'stripe', title: 'Product Manager, Billing', company: 'Stripe' },
  { logo: 'wise', title: 'Product Manager, Cards', company: 'Wise' },
]
const STAGES = ['Queued', 'Filling in', 'Submitting', 'Submitted'] as const

function AppliesScreen() {
  const reduce = useReducedMotion()
  const [tick, setTick] = useState(reduce ? 99 : 0)
  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => setTick((t) => (t >= 9 ? t : t + 1)), 650)
    return () => window.clearInterval(id)
  }, [reduce])
  /* Row 0 runs through to Submitted, row 1 stops to ask a question, row 2 follows */
  const stage = (k: number) => Math.max(0, Math.min(3, tick - k * 2))
  return (
    <>
      <AppTopBar search="Job title, skill or company" action="applied" label="Applied" badge="3" />
      <div className="nh-app__body">
        <div className="nh-app__seg"><span>Search Jobs</span><span className="is-on">Applications</span><span>Questions</span></div>
        <ul className="nh-runs">
          {RUNS.map((r, k) => {
            const s = stage(k)
            const asks = k === 1 && s >= 2
            const label = asks ? 'Needs you' : STAGES[s]
            return (
              <li key={r.company} className="nh-run" style={{ animationDelay: `${0.1 + k * 0.12}s` }}>
                <div className="nh-run__row">
                  <LogoTile logo={r.logo} size={30} />
                  <div className="nh-run__text">
                    <div className="nh-run__title">{r.title}</div>
                    <div className="nh-run__co">{r.company}</div>
                  </div>
                  <span className={`nh-run__chip is-${asks ? 'ask' : s === 3 ? 'done' : s === 0 ? 'wait' : 'busy'}`}>{label}</span>
                </div>
                {k === 0 && s >= 1 && <div className="nh-run__note">Tailored for this job: added <b>UPI</b> and <b>payments risk</b> to your skills</div>}
                {asks && <div className="nh-run__note is-ask">A question to answer: your notice period. Asked once, then remembered.</div>}
              </li>
            )
          })}
        </ul>
      </div>
      <AppTabBar active="apply" />
    </>
  )
}

/* ─────────────────────────── 4. Emails ─────────────────────────── */

function EmailsScreen() {
  /* The app's own flow (nexthire-mobile CompanyDeck + CompanySend): swipe right on a
     company, the "Email people at …" sheet rises over the deck, you tick who to write to,
     tap "Email 3 people", and the emails go from your Gmail with their follow-ups. */
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<'deck' | 'sheet' | 'sending' | 'sent'>(reduce ? 'sheet' : 'deck')
  const [ticked, setTicked] = useState(reduce ? 3 : 0)
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])
  const onPick = () => {
    if (reduce || phase !== 'deck') return
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms))
    at(150, () => setPhase('sheet'))
    at(1100, () => setTicked(1))
    at(1400, () => setTicked(2))
    at(1700, () => setTicked(3))
    at(2400, () => setPhase('sending'))
    at(3100, () => setPhase('sent'))
  }
  const people = PEOPLE.slice(0, 3)
  return (
    <>
      <AppTopBar search="Company name" action="emails" label="Emails" />
      <div className="nh-app__body nh-app__body--deck nh-ems">
        <div className="nh-app__seg"><span className="is-on">Hiring now</span><span>All companies</span></div>
        <SwipeDeck kind="company" items={COMPANIES} onPick={onPick} />

        <AnimatePresence>
          {(phase === 'sheet' || phase === 'sending') && (
            <motion.div key="scrim" className="nh-ems__scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          )}
          {(phase === 'sheet' || phase === 'sending') && (
            <motion.div
              key="sheet"
              className="nh-ems__sheet"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            >
              <span className="nh-ems__grab" aria-hidden="true" />
              <div className="nh-ems__title"><LogoTile logo="razorpay" size={24} />Email people at Razorpay</div>
              <div className="nh-ems__reach">
                <b>Who to reach</b>
                <span className="nh-ems__place">Bengaluru</span>
              </div>
              <div className="nh-ems__chips"><span className="is-on">Recruiters</span><span className="is-on">HR</span><span>Product leaders</span></div>
              <ul className="nh-ems__people">
                {people.map((p, k) => (
                  <motion.li key={p.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + k * 0.12 }}>
                    <span className={`nh-people__box${k < ticked ? ' is-on' : ''}`} aria-hidden="true">
                      {k < ticked && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7" /></svg>}
                    </span>
                    <Avatar name={p.name} size={30} />
                    <div className="nh-people__text">
                      <div className="nh-people__name">{p.name}</div>
                      <div className="nh-people__role">{p.title}</div>
                    </div>
                  </motion.li>
                ))}
              </ul>
              <div className={`nh-ems__send${phase === 'sending' ? ' is-down' : ''}`}>{phase === 'sending' ? 'Sending' : ticked ? `Email ${ticked} ${ticked === 1 ? 'person' : 'people'}` : 'Email them'}</div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {phase === 'sent' && (
            <motion.div key="toast" className="nh-ems__toast" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 26 }}>
              <span className="nh-ems__gm"><GmailLogo width={18} /></span>
              <span><b>Sent to 3 people at Razorpay</b>From {PERSONA.email}, resume attached. Follow-ups are set.</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <AppTabBar active="email" />
    </>
  )
}

/* ─────────────────────────── 5. Follows up ─────────────────────────── */

const THREADS = [
  { name: 'Priya Sharma', company: 'Razorpay', label: 'Interested', tone: 'good', line: 'Thanks Aarav! Are you free on Thursday for a quick call?', when: '2m' },
  { name: 'Tom Hughes', company: 'Wise', label: 'Question', tone: 'ask', line: 'Happy to chat. Are you open to working from London?', when: '1h' },
  { name: 'Rohan Iyer', company: 'Razorpay', label: 'Follow-up 1 sent', tone: 'wait', line: 'The next one goes in 3 days, unless he replies.', when: '1d' },
  { name: 'Maya Chen', company: 'Stripe', label: 'Out of office', tone: 'wait', line: 'Back on Monday.', when: '2d' },
]

function FollowsScreen() {
  const reduce = useReducedMotion()
  const [ping, setPing] = useState(Boolean(reduce))
  useEffect(() => {
    if (reduce) return
    const t = window.setTimeout(() => setPing(true), 1400)
    return () => window.clearTimeout(t)
  }, [reduce])
  return (
    <>
      <AnimatePresence>
        {ping && (
          <motion.div className="nh-ping" initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }}>
            <span className="nh-ping__icon nh-ping__icon--gmail" aria-hidden="true">
              <GmailLogo width={18} />
            </span>
            <div>
              <div className="nh-ping__top"><b>Gmail</b><span>now</span></div>
              <div className="nh-ping__body"><b>Priya Sharma:</b> Are you free on Thursday for a quick call?</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AppTopBar search="Company name" action="emails" label="Emails" badge="2" />
      <div className="nh-app__body">
        <div className="nh-app__seg"><span className="is-on">Replied 2</span><span>Interested 1</span><span>No reply yet</span></div>
        <ul className="nh-threads">
          {THREADS.map((t, k) => (
            <li key={t.name} style={{ animationDelay: `${0.1 + k * 0.12}s` }}>
              <Avatar name={t.name} size={32} />
              <div className="nh-threads__text">
                <div className="nh-threads__top"><b>{t.name}</b><span>{t.when}</span></div>
                <div className="nh-threads__co">{t.company} <i className={`is-${t.tone}`}>{t.label}</i></div>
                <div className="nh-threads__line">{t.line}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <AppTabBar active="email" />
    </>
  )
}

/* ─────────────────────────── 6. Interviews ─────────────────────────── */

const INVITES = [
  { logo: 'razorpay', co: 'Razorpay', msg: 'Interview on Thu, 11 Dec at 3:00 PM' },
  { logo: 'wise', co: 'Wise', msg: 'Can you meet the team on Monday?' },
  { logo: 'stripe', co: 'Stripe', msg: 'Interview booked: Fri, 10:30 AM' },
  { logo: 'phonepe', co: 'PhonePe', msg: 'Next round with the hiring manager' },
  { logo: 'plaid', co: 'Plaid', msg: "Let's set up a call this week" },
]

function InterviewsScreen() {
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? INVITES.length : 0)
  useEffect(() => {
    if (reduce) return
    const ids = INVITES.map((_, i) => window.setTimeout(() => setN(i + 1), 500 + i * 650))
    return () => ids.forEach((id) => window.clearTimeout(id))
  }, [reduce])
  return (
    <div className="nh-lockp">
      <div className="nh-lockp__clock"><span>Thursday, 4 December</span><b>9:41</b></div>
      {n > 0 && <p className="nh-lockp__count">{n} interview {n === 1 ? 'invite' : 'invites'}</p>}
      <ul className="nh-lockp__list">
        <AnimatePresence initial={false}>
          {INVITES.slice(0, n).map((v, i) => ({ v, i })).reverse().map(({ v }) => (
            <motion.li
              key={v.co}
              layout
              initial={{ opacity: 0, y: -18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 380, damping: 34, mass: 0.9 }}
            >
              <span className="nh-lockp__co">
                <img src={`/company-logos/${v.logo}.png`} alt="" />
                <span className="nh-lockp__badge"><GmailLogo width={11} /></span>
              </span>
              <span className="nh-lockp__txt">
                <span className="nh-lockp__top"><b>{v.co}</b><i>now</i></span>
                <span className="nh-lockp__msg">{v.msg}</span>
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  )
}

const SCREENS = [FindsScreen, SwipeScreen, AppliesScreen, EmailsScreen, FollowsScreen, InterviewsScreen]

/* ─────────────────────────── Section ─────────────────────────── */

export default function AgentStory() {
  const trackRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [scale, setScale] = useState(1)
  const seen = useRef(new Set<number>())
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setActive(Math.min(STEPS.length - 1, Math.max(0, Math.floor(p * STEPS.length))))
  })

  /* How far visitors get through the story, once per step per page view */
  useEffect(() => {
    if (seen.current.has(active)) return
    seen.current.add(active)
    posthog.capture('Agent Story Step Viewed', { step: active + 1, verb: STEPS[active].verb })
  }, [active])

  /* The phone is drawn at 316×640 and scaled to the screen height */
  useEffect(() => {
    const fit = () => {
      const phone = window.innerWidth < 900
      const room = window.innerHeight - (phone ? 330 : 170)
      setScale(Math.max(0.56, Math.min(1, room / 640)))
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  const goTo = (k: number) => {
    const el = trackRef.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const span = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + span * ((k + 0.5) / STEPS.length), behavior: 'smooth' })
  }

  const Screen = SCREENS[active]
  const step = STEPS[active]
  const last = active === STEPS.length - 1

  return (
    <>
    <section
      id="home-agent"
      ref={trackRef}
      className="nh-agent"
      style={{ '--steps': STEPS.length } as React.CSSProperties}
      aria-label="How NextHire works"
    >
      <div className="nh-agent__sticky">
        <div className="nh-container nh-agent__grid">
          <ol className="nh-agent__verbs">
            {STEPS.map((s, k) => {
              const off = k - active
              return (
                <li key={s.verb}>
                  <button
                    type="button"
                    className={`nh-agent__verb${off === 0 ? ' is-active' : ''}`}
                    style={{
                      transform: `translate(${-Math.abs(off) * 26}px, ${off * 96}px) rotate(${off * -5}deg)`,
                      opacity: off === 0 ? 1 : Math.max(0.1, 0.4 - Math.abs(off) * 0.1),
                    }}
                    aria-current={off === 0 ? 'step' : undefined}
                    onClick={() => goTo(k)}
                  >
                    {s.verb}
                  </button>
                </li>
              )
            })}
          </ol>

          <PhoneSlot id="story" order={2} scale={scale} pin={trackRef}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                className="nh-phone__view"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.32, 0.72, 0, 1] }}
              >
                <Screen />
              </motion.div>
            </AnimatePresence>
          </PhoneSlot>

          <div className="nh-agent__caption" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="nh-agent__count">
                  <span className="nh-agent__countnum">{active + 1} of {STEPS.length}</span>
                  <span className="nh-agent__countverb">{step.verb}</span>
                </div>
                <h3 className="nh-agent__title">{step.title}</h3>
                <p className="nh-agent__body">{step.body}</p>
                {last && (
                  <div className="nh-agent__cta">
                    <a
                      href={APP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nh-agent__btn"
                      onClick={() => posthog.capture('Agent Story CTA Clicked')}
                    >
                      Start free
                    </a>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
            <div className="nh-agent__dots" aria-hidden="true">
              {STEPS.map((s, k) => <i key={s.verb} className={k === active ? 'is-on' : ''} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

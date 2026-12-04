'use client'
import React, { useEffect, useRef, useState } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from 'motion/react'
import { LinkedInBadge, LogoTile, MailIcon, MatchPill, SendIcon } from './AppPhone'
import { TINT, type Tint } from './appTokens'

/* The one-by-one deck from the app (Auto Apply and the Recruiter Email Agent on a
   phone): one big tinted card, ✕ to skip, the cyan button to apply or to email.
   Plays a right swipe and a left swipe by itself, then the visitor can drag. */

export type JobCard = {
  id: string
  logo: string
  company: string
  title: string
  meta: string
  chips: string[]
  match: number
  tint: Tint
}

export type CompanyCard = {
  id: string
  logo: string
  company: string
  domain: string
  place: string
  bestMatch: string
  chips: string[]
  match: number
  tint: Tint
}

type Kind = 'job' | 'company'
type Dir = 1 | -1

function Card({
  kind, item, depth, stamp, onDecide,
}: {
  kind: Kind
  item: JobCard | CompanyCard
  depth: number
  stamp: Dir | 0
  onDecide: (d: Dir) => void
}) {
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-220, 220], [-14, 14])
  const yes = useTransform(x, [20, 110], [0, 1])
  const no = useTransform(x, [-110, -20], [1, 0])
  const top = depth === 0
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 90 || Math.abs(info.velocity.x) > 600) onDecide(info.offset.x > 0 ? 1 : -1)
  }
  return (
    <motion.div
      className="nh-deck2__card"
      style={{ x: top ? x : 0, rotate: top ? rotate : 0, zIndex: 10 - depth, background: TINT[item.tint] }}
      initial={{ scale: 0.92, y: 22, opacity: 0 }}
      animate={{ scale: 1 - depth * 0.045, y: depth * -10, opacity: depth > 1 ? 0 : 1 }}
      variants={{
        out: (d: Dir) => ({ x: d * 400, rotate: d * 22, opacity: 0, transition: { duration: 0.42, ease: [0.32, 0.72, 0, 1] } }),
      }}
      exit="out"
      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
      drag={top ? 'x' : false}
      dragSnapToOrigin
      dragElastic={0.9}
      onDragEnd={top ? onDragEnd : undefined}
      whileDrag={{ cursor: 'grabbing' }}
    >
      {top && (
        <>
          <motion.span className="nh-deck2__stamp is-yes" style={{ opacity: stamp === 1 ? 1 : yes }}>
            {kind === 'job' ? 'Apply' : 'Email'}
          </motion.span>
          <motion.span className="nh-deck2__stamp is-no" style={{ opacity: stamp === -1 ? 1 : no }}>Skip</motion.span>
        </>
      )}
      <div className="nh-deck2__head">
        <MatchPill value={item.match} />
        <span className="nh-deck2__expand" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
        </span>
      </div>
      <div className="nh-deck2__hero"><LogoTile logo={item.logo} size={58} /></div>
      {kind === 'job' ? (
        <>
          <div className="nh-deck2__co"><LogoTile logo={item.logo} size={22} />{item.company}</div>
          <div className="nh-deck2__title">{(item as JobCard).title}</div>
          <div className="nh-deck2__meta">{(item as JobCard).meta}</div>
        </>
      ) : (
        <>
          <div className="nh-deck2__name"><LogoTile logo={item.logo} size={26} />{item.company}<LinkedInBadge /></div>
          <div className="nh-deck2__meta">{(item as CompanyCard).domain} · {(item as CompanyCard).place}</div>
          <div className="nh-deck2__best">Your best match here: <b>{(item as CompanyCard).bestMatch}</b></div>
        </>
      )}
      <div className="nh-deck2__chips">
        {item.chips.map((c) => <span key={c}>{c}</span>)}
      </div>
    </motion.div>
  )
}

export default function SwipeDeck({
  kind,
  items,
  onPick,
}: {
  kind: Kind
  items: Array<JobCard | CompanyCard>
  onPick?: (picked: number, item: JobCard | CompanyCard) => void
}) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [dir, setDir] = useState<Dir>(1)
  const [stamp, setStamp] = useState<Dir | 0>(0)
  const picked = useRef(0)
  const touched = useRef(false)

  const idx = useRef(0)
  const decide = (d: Dir) => {
    const n = idx.current
    if (n >= items.length) return
    if (d === 1) {
      picked.current += 1
      onPick?.(picked.current, items[n])
    }
    idx.current = n + 1
    setDir(d)
    setStamp(0)
    setI(n + 1)
  }
  const user = (d: Dir) => {
    touched.current = true
    decide(d)
  }

  useEffect(() => {
    if (reduce) return
    const plan: Array<[number, () => void]> = [
      [1300, () => setStamp(1)],
      [1850, () => decide(1)],
      [3000, () => setStamp(-1)],
      [3550, () => decide(-1)],
    ]
    const timers = plan.map(([ms, fn]) => window.setTimeout(() => { if (!touched.current) fn() }, ms))
    return () => timers.forEach(window.clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce])

  const done = i >= items.length
  return (
    <div className="nh-deck2">
      <div className="nh-deck2__stack">
        <AnimatePresence custom={dir}>
          {items.slice(i, i + 2).map((it, depth) => (
            <Card key={it.id} kind={kind} item={it} depth={depth} stamp={depth === 0 ? stamp : 0} onDecide={user} />
          )).reverse()}
        </AnimatePresence>
        {done && (
          <motion.div className="nh-deck2__done" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <p>{kind === 'job' ? 'Applying to your picks.' : 'Emails on their way.'}</p>
            <button type="button" onClick={() => { touched.current = true; picked.current = 0; idx.current = 0; setI(0) }}>Start again</button>
          </motion.div>
        )}
      </div>
      <div className="nh-deck2__actions">
        <button type="button" className="nh-deck2__no" aria-label="Skip" disabled={done} onClick={() => user(-1)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <button
          type="button"
          className="nh-deck2__yes"
          aria-label={kind === 'job' ? 'Apply' : 'Email them'}
          disabled={done}
          onClick={() => user(1)}
        >
          {kind === 'job' ? <SendIcon size={22} /> : <MailIcon size={24} />}
        </button>
      </div>
    </div>
  )
}

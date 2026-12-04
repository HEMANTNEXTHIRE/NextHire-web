'use client'

import posthog from 'posthog-js'
import { motion } from 'motion/react'
import Film, { span, useFilmTime } from '@/components/film/Film'
import { Avatar, LinkedInBadge, LogoTile, MatchPill } from '@/components/phone/AppPhone'
import { TINT } from '@/components/phone/appTokens'
import { PEOPLE, PERSONA } from '@/components/phone/demoData'
import GmailLogo from '@/components/brand/GmailLogo'

const APP_URL = 'https://app.nexthireconsulting.com'

/* The Recruiter Email Agent, played like a video, in the app's own order
   (Companies → People → Emails): swipe right on a company, it finds the people
   hiring there, it writes from your Gmail with your resume attached, and the
   reply lands in your inbox. */

const LENGTH = 21000
const CHAPTERS = [
  { at: 0, label: 'Swipe right on a company' },
  { at: 2700, label: 'It finds the people hiring' },
  { at: 5400, label: 'It emails them from your Gmail' },
  { at: 9600, label: 'They reply' },
  { at: 13000, label: 'Interviews roll in' },
]

/* The payoff: interview invites, one after another, newest on top like a lock screen */
const INVITES = [
  { logo: 'razorpay', co: 'Razorpay', msg: 'Interview on Thu, 11 Dec at 3:00 PM' },
  { logo: 'wise', co: 'Wise', msg: 'Can you meet the team on Monday?' },
  { logo: 'stripe', co: 'Stripe', msg: 'Interview booked: Fri, 12 Dec, 10:30 AM' },
  { logo: 'phonepe', co: 'PhonePe', msg: 'Next round: a chat with the hiring manager' },
  { logo: 'plaid', co: 'Plaid', msg: "Let's set up a call this week" },
  { logo: 'revolut', co: 'Revolut', msg: 'Invite: Senior PM, Lending' },
]
const INVITE_AT = (i: number) => 13400 + i * 700

const BODY = `Hi Priya, I'm Aarav, a product manager with ${PERSONA.years} years in payments. I saw the Senior PM role on your team and would love to talk.`

const FACTS = [
  { k: 'From your own Gmail', v: 'Not a no-reply address. Your name, your inbox.' },
  { k: 'Resume attached', v: 'Every email carries the resume from your profile.' },
  { k: 'Three follow-ups, free', v: 'They stop the moment someone replies.' },
]

function Scene() {
  const t = useFilmTime()

  /* Scene 1: the company card swipes right */
  const swipe = span(t, 1700, 2500)
  const stamp = span(t, 1300, 1700)
  const s1 = t < 2700

  /* Scene 2: people appear one by one and get ticked */
  const s2 = t >= 2600 && t < 5500
  const shown = (i: number) => t > 2900 + i * 380
  const ticked = (i: number) => t > 4200 + i * 280

  /* Scene 3: the email writes itself and sends */
  const s3 = t >= 5300 && t < 9700
  const body = BODY.slice(0, Math.round(span(t, 5900, 8400) * BODY.length))
  const sendDown = t > 8700 && t < 8950
  const sent = t > 8950

  /* Scene 4: the reply */
  const s4 = t >= 9500
  const fade = span(t, 20500, 21000)
  const s5 = t >= 12900
  const arrived = INVITES.filter((_, i) => t > INVITE_AT(i)).length

  return (
    <div className="nh-ef" style={{ opacity: 1 - fade }}>
      {/* 1 */}
      <div className={`nh-ef__scene${s1 ? ' is-on' : ''}`}>
        <div className="nh-ef__card nh-app" style={{ background: TINT.rose, transform: `translateX(${swipe * 140}%) rotate(${swipe * 14}deg)`, opacity: 1 - swipe }}>
          <div className="nh-ef__cardtop">
            <LogoTile logo="razorpay" size={44} />
            <MatchPill value={86} />
          </div>
          <div className="nh-ef__cname">Razorpay <LinkedInBadge /></div>
          <div className="nh-ef__cmeta">razorpay.com · Bengaluru, India</div>
          <div className="nh-ef__best">Your best match here<b>Senior Product Manager, Payments</b></div>
          <span className="nh-ef__stamp" style={{ opacity: stamp, transform: `rotate(-12deg) scale(${0.8 + stamp * 0.2})` }}>Email them</span>
        </div>
        <div className="nh-ef__card nh-ef__card--next nh-app" style={{ background: TINT.butter, transform: `translateY(${(1 - swipe) * 22}px) scale(${0.93 + swipe * 0.07})`, opacity: 0.75 + swipe * 0.25 }} aria-hidden="true">
          <div className="nh-ef__cardtop">
            <LogoTile logo="wise" size={44} />
            <MatchPill value={81} />
          </div>
          <div className="nh-ef__cname">Wise <LinkedInBadge /></div>
          <div className="nh-ef__cmeta">wise.com · London, United Kingdom</div>
          <div className="nh-ef__best">Your best match here<b>Product Manager, Cards</b></div>
        </div>
      </div>

      {/* 2 */}
      <div className={`nh-ef__scene${s2 ? ' is-on' : ''}`}>
        <div className="nh-ef__panel nh-app">
          <div className="nh-ef__phead"><LogoTile logo="razorpay" size={24} /> People at Razorpay</div>
          <ul className="nh-ef__people">
            {PEOPLE.slice(0, 3).map((p, i) => (
              <li key={p.name} className={shown(i) ? 'is-in' : ''}>
                <Avatar name={p.name} size={36} />
                <span className="nh-ef__pn"><b>{p.name}</b>{p.title}</span>
                <span className={`nh-ef__tick${ticked(i) ? ' is-on' : ''}`} aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7" /></svg>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 3 */}
      <div className={`nh-ef__scene${s3 ? ' is-on' : ''}`}>
        <div className="nh-ef__mail">
          <div className="nh-ef__mailbar"><i /><i /><i /><span>New message</span></div>
          <div className="nh-ef__row"><span>From</span>{PERSONA.email}</div>
          <div className="nh-ef__row"><span>To</span>Priya Sharma</div>
          <div className="nh-ef__row"><span>Subject</span>Senior Product Manager, Payments</div>
          <p className="nh-ef__body">{body}{t > 5900 && t < 8400 && <em className="nh-ov2__caret nh-ov2__caret--ink" />}</p>
          <div className="nh-ef__foot">
            <span className="nh-ef__file">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M21 12l-8.5 8.5a5 5 0 01-7-7L14 5a3.5 3.5 0 015 5l-8.5 8.5a2 2 0 01-3-3L15 8" /></svg>
              {PERSONA.resume}
            </span>
            <span className={`nh-ef__send${sendDown ? ' is-down' : ''}${sent ? ' is-sent' : ''}`}>{sent ? 'Sent' : 'Send'}</span>
          </div>
        </div>
      </div>

      {/* 4: the reply arrives as a real Gmail notification */}
      <div className={`nh-ef__scene nh-ef__scene--lock${s4 ? ' is-on' : ''}`}>
        <div className={`nh-ef__lock${s5 ? ' is-invites' : ''}`}>
          <div className="nh-ef__clock">
            <span>Thursday, 4 December</span>
            <b>10:52</b>
          </div>
          <div className={`nh-gn nh-gn--reply${t > 10000 ? ' is-in' : ''}`}>
            <span className="nh-gn__app"><GmailLogo /></span>
            <span className="nh-gn__txt">
              <span className="nh-gn__top"><b>Gmail</b><i>now</i></span>
              <b className="nh-gn__from">Priya Sharma</b>
              <span className="nh-gn__subj">Re: Senior Product Manager, Payments</span>
              <span className="nh-gn__prev">Thanks Aarav, this looks like a fit. Are you free for a call on Thursday?</span>
            </span>
          </div>
          <div className={`nh-gn nh-gn--reply nh-gn--2${t > 11100 ? ' is-in' : ''}`}>
            <span className="nh-gn__app"><GmailLogo /></span>
            <span className="nh-gn__txt">
              <span className="nh-gn__top"><b>Gmail</b><i>now</i></span>
              <b className="nh-gn__from">Rohan Iyer</b>
              <span className="nh-gn__subj">Re: Senior Product Manager, Payments</span>
              <span className="nh-gn__prev">Looping in Priya from our hiring team.</span>
            </span>
          </div>
          <div className="nh-ef__invites" aria-hidden={!s5}>
            {arrived > 0 && <p className="nh-ef__count">{arrived} interview {arrived === 1 ? 'invite' : 'invites'}</p>}
            {INVITES.map((v, i) => ({ v, i })).filter(({ i }) => i < arrived).reverse().map(({ v, i }) => (
              <motion.div
                key={v.co}
                layout
                className="nh-gn nh-gn--invite"
                style={{ zIndex: i }}
                initial={{ opacity: 0, y: -18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 380, damping: 34, mass: 0.9 }}
              >
                <span className="nh-gn__co">
                  <img src={`/company-logos/${v.logo}.png`} alt="" />
                  <span className="nh-gn__badge"><GmailLogo /></span>
                </span>
                <span className="nh-gn__txt">
                  <span className="nh-gn__top nh-gn__top--row"><b className="nh-gn__from">{v.co}</b><i>now</i></span>
                  <span className="nh-gn__prev">{v.msg}</span>
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function EmailAgentBand() {
  return (
    <section id="home-email" className="nh-sec" aria-labelledby="email-title">
      <div className="nh-container">
        <header className="nh-sh">
          <p className="nh-sh__kicker">Recruiter Email Agent</p>
          <h2 id="email-title" className="nh-sh__title">An application joins a queue. <span>An email reaches a person.</span></h2>
          <p className="nh-sh__sub">Most people never write to the people hiring. NextHire does it for you, from your own Gmail, in seconds.</p>
        </header>

        <Film length={LENGTH} chapters={CHAPTERS} label="The Recruiter Email Agent emailing the people hiring at a company">
          <Scene />
        </Film>

        <ul className="nh-facts">
          {FACTS.map((f) => (
            <li key={f.k}><b>{f.k}</b>{f.v}</li>
          ))}
        </ul>

        <div className="nh-sh__cta">
          <a
            href={`${APP_URL}/ai-outreach`}
            target="_blank"
            rel="noopener noreferrer"
            className="nh-btn nh-btn--primary nh-btn--lg"
            onClick={() => posthog.capture('Email Agent CTA Clicked')}
          >
            Email the people hiring
          </a>
        </div>
      </div>
    </section>
  )
}

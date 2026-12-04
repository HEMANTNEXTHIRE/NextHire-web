'use client'
import React, { useState, useEffect } from 'react'
import posthog from 'posthog-js'
import { AppTabBar, AppTopBar } from '@/components/phone/AppPhone'
import { PhoneSlot } from '@/components/phone/PhoneJourney'
import SwipeDeck from '@/components/phone/SwipeDeck'
import { COMPANIES } from '@/components/phone/demoData'

const APP_URL = 'https://app.nexthireconsulting.com'

/* Hero. One promise, one action, and the product itself on the right: the
   Recruiter Email Agent's one-by-one deck, exactly as it looks on a phone. Swipe
   right on a company and NextHire emails the people hiring there from your Gmail. */

/* Where the jobs come from: names taken from the scraper's source registry */
const SOURCES = [
  'Workday', 'Greenhouse', 'Lever', 'Ashby', 'iCIMS', 'SmartRecruiters', 'Workable',
  'Taleo', 'SuccessFactors', 'Oracle Cloud', 'Jobvite', 'Darwinbox', 'Keka', 'BambooHR',
  'Teamtailor', 'Personio', 'Recruitee', 'Dayforce', 'UKG', 'Paylocity',
]

export default function HeroSection() {
  const [scale, setScale] = useState(0.9)

  /* Desktop: the phone fills the fold. Phones: it peeks in below the button. */
  useEffect(() => {
    const fit = () => {
      const w = window.innerWidth
      setScale(w < 992 ? Math.min(0.86, (w - 60) / 316) : Math.max(0.78, Math.min(1, (window.innerHeight - 150) / 660)))
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  return (
    <section id="home-hero" className="nh-hero2">
      <div className="nh-container nh-hero2__grid">
        <div className="nh-hero2__copy">
          <h1 className="nh-hero2__title">
            Swipe right on <em>your next job.</em>
          </h1>
          <p className="nh-hero2__sub">
            NextHire finds the jobs that fit you, right on company career sites. Swipe right and it applies for you, then emails the people hiring from your own Gmail.
          </p>

          {/* Desktop: the two actions */}
          <div className="nh-hero2__cta">
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nh-btn nh-btn--primary nh-btn--lg"
              onClick={() => posthog.capture('Hero Start Free Clicked')}
            >
              Start free
            </a>
            <a href="#home-agent" className="nh-link">
              See how it works
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
            </a>
          </div>

          {/* Phones and tablets: Start free goes straight to the app. data-hero-cta
              tells the header to bring its own Start free back once this scrolls away. */}
          <div className="nh-hero2__mcta" data-hero-cta>
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nh-btn nh-btn--primary nh-btn--lg nh-btn--block"
              onClick={() => posthog.capture('Hero Start Free Clicked')}
            >
              Start free
            </a>
          </div>

        </div>

        <div className="nh-hero2__phone">
          <PhoneSlot id="hero" order={0} scale={scale}>
            <div className="nh-phone__view">
              <AppTopBar search="Company name" action="emails" label="Emails" />
              <div className="nh-app__body">
                <div className="nh-app__seg"><span className="is-on">Hiring now</span><span>All companies</span></div>
              </div>
              <div className="nh-app__body nh-app__body--deck">
                <SwipeDeck kind="company" items={COMPANIES} />
              </div>
              <AppTabBar active="email" />
            </div>
          </PhoneSlot>
          <div className="nh-hero2__tag nh-hero2__tag--l" aria-hidden="true">✕ Skip</div>
          <div className="nh-hero2__tag nh-hero2__tag--r" aria-hidden="true">Email the recruiters</div>
        </div>
      </div>

      <div className="nh-sources" aria-label="Hiring systems NextHire applies on">
        <div className="nh-sources__track">
          {[...SOURCES, ...SOURCES].map((s, k) => (
            <span key={`${s}-${k}`} aria-hidden={k >= SOURCES.length ? true : undefined}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

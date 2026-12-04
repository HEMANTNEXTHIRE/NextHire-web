'use client'

import { useEffect, useState } from 'react'
import AccordionFaq from '@/components/ui/AccordionFaq'
import {
  CANDIDATE_TIERS, PAID_TIERS, CHECKOUT_URL, COUNTRY_URL, CREDIT_PRICES, FREE_PLAN, PLAN_CREDIT_DAYS, QUARTERLY_SAVING,
  coachTimeFor, regionFor, tierCredits, tierPrice, type BillingCycle, type CandidateTier, type Region,
} from '@/lib/pricing'
import { PRICING_FAQS_CANDIDATES } from '@/constants/pricingFaqs'

/* Pricing, in five calm steps: the promise, the plans, what a credit buys, what each
   plan does, and the questions people ask. Every number comes from src/lib/pricing.ts. */

const HIGHLIGHT: CandidateTier['id'] = 'lite'

function money(n: number, region: Region) {
  if (region === 'IN') return `₹${n.toLocaleString('en-IN')}`
  return `$${n.toFixed(2)}`
}

function priceFor(tier: CandidateTier, cycle: BillingCycle, region: Region) {
  const p = tierPrice(tier, region)
  if (p.monthly === 0) return { main: region === 'IN' ? '₹0' : '$0', per: '', note: 'Free credits, once' }
  if (cycle === 'quarterly') {
    // The big figure is what checkout charges: the 3 month total. The per month share is a pill beside the
    // struck monthly price, so the card never says less than she will pay (3 Dec: "399/month" met a 1,198 checkout).
    return { main: money(p.quarterlyTotal, region), per: 'for 3 months', note: '', perMonth: `${money(p.quarterly, region)}/month`, was: money(p.monthly, region) }
  }
  return { main: money(p.monthly, region), per: '/month', note: 'Billed monthly' }
}

function featuresFor(tier: CandidateTier, region: Region): string[] {
  if (tier.id === 'free') {
    return [
      `${FREE_PLAN.applications} applications`,
      `${FREE_PLAN.outreachEmails} recruiter emails`,
      `${FREE_PLAN.resumes} resume and ${FREE_PLAN.coverLetters} cover letter`,
      'A short Interview Coach trial',
    ]
  }
  const c = tierCredits(tier, region)
  return [
    `${c.toLocaleString('en-US')} credits a month`,
    `Up to ${Math.floor(c / CREDIT_PRICES.autoApply).toLocaleString('en-US')} applications`,
    `or ${Math.floor(c / CREDIT_PRICES.outreach).toLocaleString('en-US')} recruiter emails`,
    'Every tool included',
  ]
}

const CREDIT_ROWS = [
  { label: 'An application', cost: `${CREDIT_PRICES.autoApply} credits`, note: 'Charged when it is submitted, or when it stops to ask you something. Failed and closed jobs cost nothing.' },
  { label: 'A recruiter email', cost: `${CREDIT_PRICES.outreach} credits`, note: 'Given back if the email bounces. Up to three follow-ups are free.' },
  { label: 'An AI tool', cost: `${CREDIT_PRICES.aiTool} credit`, note: 'Tailoring or building a resume, a cover letter, a LinkedIn or Naukri profile review.' },
  { label: 'Interview Coach', cost: `${CREDIT_PRICES.coachVoicePerMinute} credits a minute`, note: 'For voice. Written answers are priced by length.' },
  { label: 'Searching and tracking', cost: 'Free', note: 'Job search, application status and help chat never use credits.' },
]

const PLAN_ROWS: Array<{ label: string; value: (c: number) => string }> = [
  { label: 'Credits a month', value: (c) => c.toLocaleString('en-US') },
  { label: 'Applications', value: (c) => Math.floor(c / CREDIT_PRICES.autoApply).toLocaleString('en-US') },
  { label: 'Recruiter emails', value: (c) => Math.floor(c / CREDIT_PRICES.outreach).toLocaleString('en-US') },
  { label: 'Interview Coach voice', value: (c) => coachTimeFor(c) },
]

export default function PricingPageClient() {
  const [cycle, setCycle] = useState<BillingCycle>('monthly')
  const [region, setRegion] = useState<Region>('US')

  useEffect(() => {
    /* The app's backend looks the visitor up on IPinfo, the same lookup checkout uses */
    fetch(COUNTRY_URL)
      .then((r) => r.json())
      .then((d: { country?: string; band?: string }) => setRegion(regionFor(d.country, d.band)))
      .catch(() => { /* stay on dollars */ })
  }, [])

  return (
    <div className="nh-pr">
      {/* 1. The promise */}
      <section className="nh-pr__hero">
        <div className="nh-container nh-pr__heroin">
          <h1 className="nh-pr__title">Pay for what you use.</h1>
          <p className="nh-pr__sub">
            Every plan unlocks every tool. Plans differ only in how many credits you get each month, and none of them renew by themselves.
          </p>
          <div className="nh-seg" role="group" aria-label="Billing">
            {(['monthly', 'quarterly'] as BillingCycle[]).map((c) => (
              <button key={c} type="button" aria-pressed={cycle === c} className={cycle === c ? 'is-on' : ''} onClick={() => setCycle(c)}>
                {c === 'monthly' ? 'Monthly' : 'Quarterly'}
                {c === 'quarterly' && <span className="nh-seg__save">{QUARTERLY_SAVING}</span>}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. The plans */}
      <section className="nh-pr__plans" aria-label="Plans">
        <div className="nh-container">
          <ul className="nh-plans">
            {CANDIDATE_TIERS.map((tier) => {
              const p = priceFor(tier, cycle, region)
              const hi = tier.id === HIGHLIGHT
              return (
                <li key={tier.id} className={`nh-plan${hi ? ' is-hi' : ''}`}>
                  {hi && <span className="nh-plan__flag">Best place to start</span>}
                  <h2 className="nh-plan__name">{tier.name}</h2>
                  <p className="nh-plan__desc">{tier.description}</p>
                  <div className="nh-plan__price">
                    <span className="nh-plan__amount">{p.main}</span>
                    {p.per && <span className="nh-plan__per">{p.per}</span>}
                  </div>
                  {'perMonth' in p ? (
                    <p className="nh-plan__note">
                      <span className="nh-plan__pm">{p.perMonth}</span>
                      <s className="nh-plan__was">{p.was}</s>
                    </p>
                  ) : (
                    <p className="nh-plan__note">{p.note}</p>
                  )}
                  <a
                    href={CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`nh-btn nh-btn--block ${hi ? 'nh-btn--light' : tier.id === 'free' ? 'nh-btn--secondary' : 'nh-btn--primary'}`}
                  >
                    {tier.id === 'free' ? 'Start free' : `Choose ${tier.name}`}
                  </a>
                  <ul className="nh-plan__list">
                    {featuresFor(tier, region).map((f) => (
                      <li key={f}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" /></svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ul>
          <p className="nh-pr__fine">
            {region === 'IN'
              ? 'Prices in rupees for India.'
              : region === 'LOWER_INCOME'
                ? 'Prices set for your country, in US dollars.'
                : 'Prices in US dollars.'}{' '}
            Free credits are once per person. Plan credits last {PLAN_CREDIT_DAYS} days.
          </p>
        </div>
      </section>

      {/* 3. What a credit buys */}
      <section className="nh-pr__credits">
        <div className="nh-container nh-pr__split">
          <div>
            <h2 className="nh-pr__h2">What a credit buys.</h2>
            <p className="nh-pr__lead">One balance, shared across every tool. Spend it however your search needs.</p>
          </div>
          <dl className="nh-pr__rows">
            {CREDIT_ROWS.map((r) => (
              <div key={r.label} className="nh-pr__row">
                <dt>{r.label}</dt>
                <dd>
                  <b>{r.cost}</b>
                  <span>{r.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 4. What each plan does */}
      <section className="nh-pr__compare">
        <div className="nh-container">
          <h2 className="nh-pr__h2">What a month of each plan does.</h2>
          <p className="nh-pr__lead">If you spent every credit on one tool. Most people use a mix.</p>
          <div className="nh-cmp" role="table" aria-label="Plans compared">
            <div className="nh-cmp__row nh-cmp__row--head" role="row">
              <span role="columnheader" />
              {PAID_TIERS.map((t) => (
                <span key={t.id} role="columnheader" className={t.id === HIGHLIGHT ? 'is-hi' : ''}>{t.name}</span>
              ))}
            </div>
            {PLAN_ROWS.map((row) => (
              <div key={row.label} className="nh-cmp__row" role="row">
                <span role="rowheader">{row.label}</span>
                {PAID_TIERS.map((t) => (
                  <span key={t.id} role="cell" className={t.id === HIGHLIGHT ? 'is-hi' : ''}>{row.value(tierCredits(t, region))}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Questions */}
      <section id="pricing-faq" className="nh-pr__faq">
        <AccordionFaq title="Questions" items={PRICING_FAQS_CANDIDATES} />
      </section>
    </div>
  )
}

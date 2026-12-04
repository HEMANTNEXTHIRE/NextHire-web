'use client'

import Link from 'next/link'
import { LogoMark } from '@/components/brand/Logo'

/* The closing statement at the bottom of every page: one headline, one main action,
   and the second path (talk to us) as a quiet line underneath. The prop names are the
   old two-card ones so every page keeps working: "left" is the main action, "right" the
   secondary one; the *Title kickers are no longer shown. */
interface DualActionCTAProps {
  leftTitle?: string
  leftSubtitle?: string
  leftDesc?: string
  leftLabel?: string
  leftHref?: string
  rightTitle?: string
  rightSubtitle?: string
  rightDesc?: string
  rightLabel?: string
  rightHref?: string
}

const APP_URL = 'https://app.nexthireconsulting.com'
const CAL_LABEL_RE = /^(book a demo|book a discovery call|schedule now|talk to an expert)$/i

export default function DualActionCTA({
  leftSubtitle = 'Your next job is one swipe away.',
  leftDesc = 'Stop waiting on job boards. Go where the hiring happens.',
  leftLabel = 'Start free',
  leftHref = APP_URL,
  rightSubtitle = 'Hiring?',
  rightLabel = 'Book a demo',
  rightHref = '/contact-us',
}: DualActionCTAProps) {
  const isCal = CAL_LABEL_RE.test(rightLabel.trim())
  const primaryExternal = leftHref.startsWith('http')

  return (
    <section id="dual-action-cta" className="nh-close">
      <div className="nh-container nh-close__inner">
        <span className="nh-close__mark"><LogoMark size={40} colorful /></span>
        <h2 className="nh-close__title">{leftSubtitle}</h2>
        <p className="nh-close__sub">{leftDesc}</p>
        <div className="nh-close__actions">
          {primaryExternal ? (
            <a href={leftHref} target="_blank" rel="noopener noreferrer" className="nh-btn nh-btn--light nh-btn--lg">{leftLabel}</a>
          ) : (
            <Link href={leftHref} className="nh-btn nh-btn--light nh-btn--lg">{leftLabel}</Link>
          )}
        </div>
        <p className="nh-close__alt">
          {rightSubtitle}{' '}
          {isCal ? (
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              data-cal-namespace="30min"
              data-cal-link="hemant-nexthire/30min"
              data-cal-config='{"layout":"month_view"}'
            >
              {rightLabel} →
            </a>
          ) : (
            <Link href={rightHref}>{rightLabel} →</Link>
          )}
        </p>
      </div>
    </section>
  )
}

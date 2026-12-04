import type { Metadata } from 'next'
import DualActionCTA from '@/components/ui/DualActionCTA'
import Manifesto from './Manifesto'
import WhyDive from './WhyDive'

export const metadata: Metadata = {
  title: 'Why NextHire | Most Jobs Never Reach a Job Board',
  description:
    'Most people apply to a few job board listings and wait. NextHire goes to company career sites, applies for you, and emails the people hiring from your own Gmail.',
  alternates: { canonical: '/why' },
}

/* What you do today, and what changes. Short lines, one idea each. */
const TODAY = ['One portal’s listings', 'One form at a time', 'One resume for every job', 'A queue, then silence']
const WITH = ['Company career sites, best match first', 'Swipe right. It applies', 'A resume tailored to each job', 'It emails the people hiring, and follows up']

export default function WhyPage() {
  return (
    <div className="nh-why">
      <WhyDive />

      <Manifesto />

      <section className="nh-vs" aria-labelledby="why-vs">
        <div className="nh-container">
          <header className="nh-sh">
            <p className="nh-sh__kicker">What changes</p>
            <h2 id="why-vs" className="nh-sh__title">Same search.<span>Different ending.</span></h2>
          </header>
          <div className="nh-vs__grid">
            <div className="nh-vs__card">
              <p className="nh-vs__label">A job portal</p>
              <ul>
                {TODAY.map((t) => (
                  <li key={t}><span className="nh-vs__ico" aria-hidden="true">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                  </span>{t}</li>
                ))}
              </ul>
            </div>
            <div className="nh-vs__card nh-vs__card--us">
              <p className="nh-vs__label">NextHire</p>
              <ul>
                {WITH.map((t) => (
                  <li key={t}><span className="nh-vs__ico" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
                  </span>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <DualActionCTA
        leftSubtitle="Stop waiting. Start reaching."
        leftDesc="Go where the jobs are, and to the people hiring."
      />
    </div>
  )
}

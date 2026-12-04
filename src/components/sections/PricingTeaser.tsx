import Link from 'next/link'

/* What it costs, in four numbers (public/llms.txt, the pricing source of truth).
   The full plan table lives on /pricing. */
const ITEMS = [
  { n: 'Free', l: 'to start', d: '3 applications and 3 emails, once.' },
  { n: '4', l: 'credits an application', d: 'Failed and closed jobs cost nothing.' },
  { n: '8', l: 'credits an email', d: 'Given back if it bounces.' },
  { n: '0', l: 'for follow-ups', d: 'Up to three per person.' },
]

export default function PricingTeaser() {
  return (
    <section id="home-price" className="nh-price2">
      <div className="nh-container">
        <div className="nh-price2__head">
          <h2 className="nh-price2__title">Pay for what you use.</h2>
          <p className="nh-price2__sub">
            Plans from ₹499 or $9.99 a month. Every plan unlocks every tool, and none of them renew by themselves.
          </p>
        </div>
        <ul className="nh-price2__grid">
          {ITEMS.map((it) => (
            <li key={it.l}>
              <span className="nh-price2__n">{it.n}</span>
              <span className="nh-price2__l">{it.l}</span>
              <span className="nh-price2__d">{it.d}</span>
            </li>
          ))}
        </ul>
        <Link href="/pricing" className="nh-price2__link">
          See all plans
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </Link>
      </div>
    </section>
  )
}

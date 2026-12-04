const APP_URL = 'https://app.nexthireconsulting.com'

/* The tools that sit around the agent. One line each, no mockups. */
const TOOLS = [
  {
    name: 'Resume Builder',
    line: 'A clean resume in minutes, and a new version for every role you want.',
    href: `${APP_URL}/resume/builder`,
  },
  {
    name: 'Profile Optimizer',
    line: 'Rewrites your professional profiles so recruiters find you in search.',
    href: `${APP_URL}/profile/linkedin`,
  },
  {
    name: 'Job Tracker',
    line: 'Every application in one place, with a nudge before it goes quiet. Free.',
    href: `${APP_URL}/tracker`,
  },
]

export default function MoreTools() {
  return (
    <section id="home-more" className="nh-more">
      <div className="nh-container">
        <header className="nh-sh">
          <p className="nh-sh__kicker">Also included</p>
          <h2 className="nh-sh__title">And the rest of your search.</h2>
        </header>
        <ul className="nh-more__grid">
          {TOOLS.map((t) => (
            <li key={t.name}>
              <a href={t.href} target="_blank" rel="noopener noreferrer" className="nh-more__item">
                <span className="nh-more__name">
                  {t.name}
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9l6-6M4 3h5v5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <span className="nh-more__line">{t.line}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

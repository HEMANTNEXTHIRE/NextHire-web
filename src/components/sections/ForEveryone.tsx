import { TINT } from '@/components/phone/appTokens'

/* Who it is for: six people the reader might be, each with the one thing NextHire
   changes for them. Tints are the app's own card colours. */
const PEOPLE = [
  { who: 'Looking for your first job', what: 'No network yet. It finds the recruiters and writes to them for you.', tint: TINT.mint },
  { who: 'Switching careers', what: 'Your resume is retold for each new role, so the right skills come first.', tint: TINT.periwinkle },
  { who: 'Senior and selective', what: 'Skip the queue. Reach hiring managers at the companies you pick.', tint: TINT.butter },
  { who: 'Coming back after a break', what: 'Restart without the grind. Swipe, and it does the applying.', tint: TINT.rose },
  { who: 'Searching while you work', what: 'It works through the day. You check your inbox in the evening.', tint: TINT.sky },
  { who: 'Anywhere in the world', what: 'Career sites in India, the US, the UK and beyond, in one deck.', tint: TINT.peach },
]

export default function ForEveryone() {
  return (
    <section id="home-everyone" className="nh-ev" aria-labelledby="ev-title">
      <div className="nh-container">
        <header className="nh-sh">
          <p className="nh-sh__kicker">Who it’s for</p>
          <h2 id="ev-title" className="nh-sh__title">Built for whoever <span>you are.</span></h2>
          <p className="nh-sh__sub">Fresher or director, in Bengaluru or Boston. The search is the same chore for everyone, and NextHire takes it off your hands.</p>
        </header>
        <ul className="nh-ev__grid">
          {PEOPLE.map((p) => (
            <li key={p.who} style={{ background: p.tint }}>
              <h3>{p.who}</h3>
              <p>{p.what}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

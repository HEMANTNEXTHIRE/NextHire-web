import type { Metadata } from 'next'
import DualActionCTA from '@/components/ui/DualActionCTA'
import StoryWall from '@/components/sections/StoryWall'

export const metadata: Metadata = {
  title: 'Wall of love | NextHire',
  description: 'What job seekers say after using NextHire: auto apply, the recruiter email agent, Interview Coach and more.',
  openGraph: {
    title: 'Wall of love | NextHire',
    description: 'What job seekers say after using NextHire.',
  },
  alternates: { canonical: 'https://www.nexthireconsulting.com/success-story' },
}

export default function SuccessStoryPage() {
  return (
    <>
      <section className="nh-wall" aria-labelledby="wall-title">
        <div className="nh-container">
          <header className="nh-wall__head">
            <p className="nh-sh__kicker">Wall of love</p>
            <h1 id="wall-title" className="nh-display">
              <span>In their own words.</span>
              <span>They stopped waiting.</span>
            </h1>
            <p className="nh-wall__lead">Notes from job seekers who let NextHire do the applying, the emailing and the following up.</p>
          </header>
          <StoryWall />
        </div>
      </section>
      <DualActionCTA />
    </>
  )
}

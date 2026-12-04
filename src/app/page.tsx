import type { Metadata } from 'next'
import HeroSection from '@/components/sections/HeroSection'
import AgentStory from '@/components/sections/AgentStory'
import MoreTools from '@/components/sections/MoreTools'
import BeHonest from '@/components/sections/BeHonest'
import ForEveryone from '@/components/sections/ForEveryone'
import CoachSection from '@/components/sections/CoachSection'
import { PhoneJourney } from '@/components/phone/PhoneJourney'
import AccordionFaq from '@/components/ui/AccordionFaq'
import DualActionCTA from '@/components/ui/DualActionCTA'

const HOME_FAQS = [
  {
    question: 'What does NextHire actually do?',
    answer: 'It finds jobs that fit your profile, straight from company career sites, best match first. You swipe through them. For the jobs you pick, it fills in the application on the company\'s own site, and it can email the recruiters and hiring managers there from your Gmail.',
  },
  {
    question: 'Is the email really sent from my Gmail?',
    answer: 'Yes. You connect your Gmail once, and every email goes out from your own address with your resume attached. Replies come to your inbox. Up to three follow-ups go out at no cost, and they stop as soon as someone replies.',
  },
  {
    question: 'Will it send anything I did not choose?',
    answer: 'No. It applies only to the jobs you pick and emails only the people you pick. If a form asks something only you know, it stops and asks you, then remembers your answer for the next form.',
  },
  {
    question: 'Which sites can it apply on?',
    answer: 'Company career sites and the hiring systems behind them, such as Workday, Greenhouse, Lever and Ashby, with more added all the time. Job board listings are applied to in your own Chrome with the NextHire extension.',
  },
  {
    question: 'When do I pay?',
    answer: 'You can start free. After that you pay upfront for a monthly or quarterly plan, and each action uses credits from one shared balance: 4 for an application, 8 for an email. There are no success fees, and plans never renew by themselves.',
  },
  {
    question: 'Does it work outside India?',
    answer: 'Yes. You pay in rupees in India and in dollars elsewhere, and the search covers company career sites in India, the US, the UK and beyond. The app is in English.',
  },
]

export const metadata: Metadata = {
  title: 'NextHire | Swipe Right on Your Next Job',
  description:
    'NextHire finds jobs on company career sites. Swipe right and it applies for you, then emails the recruiters from your own Gmail. Start free.',
  openGraph: {
    title: 'NextHire | Swipe Right on Your Next Job',
    description:
      'Swipe right and NextHire applies for you, then emails the recruiters from your own Gmail. Start free.',
    url: 'https://www.nexthireconsulting.com',
  },
  twitter: {
    title: 'NextHire | Swipe Right on Your Next Job',
    description:
      'Swipe right and NextHire applies for you, then emails the recruiters from your own Gmail. Start free.',
  },
  alternates: {
    canonical: 'https://www.nexthireconsulting.com',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* 1–3 share one phone: it glides from the hero into each section */}
      <PhoneJourney>
      {/* 1. Hero: the promise and the Email Agent deck */}
      <HeroSection />

      {/* 2. Be honest: apply, wait, an empty inbox, then replies */}
      <BeHonest />

      {/* 3. The agent, one phone: finds, you swipe, applies, emails, follows up */}
      <AgentStory />

      {/* 4. One more thing: the phone becomes a laptop for Interview Coach */}
      <CoachSection />
      </PhoneJourney>

      {/* 6. Who it is for */}
      <ForEveryone />

      {/* 7. The other tools, one line each */}
      <MoreTools />

      {/* 8. FAQ */}
      <section id="home-faq" style={{ background: '#ffffff', padding: 'clamp(72px, 10vw, 100px) 0' }}>
        <AccordionFaq title="Questions" items={HOME_FAQS} />
      </section>

      {/* 7. Dual CTA: Get Started / Talk to an Expert */}
      <DualActionCTA />
    </>
  )
}

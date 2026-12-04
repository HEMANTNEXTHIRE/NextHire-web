import type { Metadata } from 'next'
import CompaniesPageClient from '@/components/sections/CompaniesPageClient'
import DualActionCTA from '@/components/ui/DualActionCTA'

export const metadata: Metadata = {
  title: 'For Companies | NextHire — AI Recruiting Platform',
  description:
    'Five AI agents for sourcing, screening, SMS, video interviews, and outreach. Hire faster with 800M+ profiles and 50+ ATS integrations.',
  openGraph: {
    title: 'NextHire for Companies',
    description: 'AI-powered recruiting: sourcing, phone screening, outreach, and more — in one platform.',
  },
  alternates: { canonical: 'https://www.nexthireconsulting.com/companies' },
}

export default function CompaniesPage() {
  return (
    <>
      <CompaniesPageClient />
      <DualActionCTA
        leftSubtitle="Build a team that wins."
        leftDesc="AI agents source, screen and reach out, so your team only meets finalists."
        leftLabel="Start hiring free"
        leftHref="https://app.nexthireconsulting.com"
        rightSubtitle="Prefer a walkthrough?"
        rightLabel="Book a demo"
        rightHref="/contact-us"
      />
    </>
  )
}

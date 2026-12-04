/* The Wall of love on /success-story. Only real stories go here: each one should come from
   something a real user sent or posted (a review, an email, a message, in-app feedback).

   To add one, append an object. Everything except quote and name is optional:
   - product: which part of NextHire it is about (used by the filter chips)
   - source:  where it came from, shown under the name (e.g. 'Email to the team', 'App review')
   - date:    month and year, e.g. 'Nov 2026'
   - outcome: a short tag for the result, e.g. 'Hired', 'Interview', 'Offer'
   - image:   a screenshot in /public/stories/ instead of (or as well as) a typed quote */

export type Product = 'Auto Apply' | 'Email Agent' | 'Interview Coach' | 'Resume Builder' | 'Profile Optimizer' | 'Job Tracker'

export type Story = {
  quote: string
  name: string
  role?: string
  company?: string
  product?: Product
  source?: string
  date?: string
  outcome?: string
  image?: string
}

export const PRODUCTS: Product[] = ['Auto Apply', 'Email Agent', 'Interview Coach', 'Resume Builder', 'Profile Optimizer', 'Job Tracker']

export const STORIES: Story[] = [
  {
    quote: 'Within 3 weeks I had 5 interview calls. The AI applied to 200+ relevant roles while I slept. Every application had a tailored resume. Landed a senior role with a 40% salary bump.',
    name: 'Rahul Sharma', role: 'Senior Software Engineer', company: 'FinTech Startup', product: 'Auto Apply', outcome: 'Hired',
  },
  {
    quote: 'The real-time coaching during live calls was a superpower. I knew exactly what to say before the interviewer finished the question.',
    name: 'Priya Menon', role: 'Data Scientist', company: 'Global Tech Corp', product: 'Interview Coach',
  },
  {
    quote: 'Reached hiring managers directly instead of waiting for ATS. Best investment I’ve made in my career.',
    name: 'Arjun Patel', role: 'Product Manager', company: 'E-Commerce Leader', product: 'Email Agent',
  },
  {
    quote: 'ATS was killing my applications silently. After the AI rebuilt my resume for each role, my callback rate jumped overnight.',
    name: 'Sneha Reddy', role: 'QA Engineer', company: 'SaaS Company', product: 'Resume Builder',
  },
  {
    quote: 'Landed 3 offers and negotiated the best package of my career.',
    name: 'Vikram Singh', role: 'DevOps Engineer', company: 'Cloud Services Company', product: 'Interview Coach', outcome: 'Offer',
  },
  {
    quote: 'Every application tracked, every follow-up automated. Zero dropped balls across 80+ applications.',
    name: 'Ananya Krishnan', role: 'AI/ML Engineer', company: 'Research Lab', product: 'Job Tracker',
  },
  {
    quote: 'Found a hidden role that never appeared on any job board. The agent surfaced it from a company’s careers page directly.',
    name: 'Deepak Nair', role: 'Full Stack Developer', company: 'Series B Startup', product: 'Auto Apply', outcome: 'Hired',
  },
  {
    quote: 'Ranked first for my target keywords on three major portals within two weeks. Recruiters started reaching out to me.',
    name: 'Meera Iyer', role: 'UX Designer', company: 'Product Studio', product: 'Profile Optimizer',
  },
  {
    quote: 'Coming from a non-traditional background I thought landing a senior tech role was impossible. The outreach agent introduced me directly to three founders. One of them hired me. The team believed in my story before I even knew how to tell it.',
    name: 'Rohan Mehta', role: 'Growth Lead', company: 'AI Research Lab', product: 'Email Agent', outcome: 'Hired',
  },
]

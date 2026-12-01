export interface FaqItem {
  question: string
  answer: string
}

export const PRICING_FAQS_CANDIDATES: FaqItem[] = [
  {
    question: 'What is a credit?',
    answer:
      'Credits are how every plan is measured. Every plan unlocks every tool, and each action uses a set number of credits from one shared balance. Plans differ only in how many credits you get each month.',
  },
  {
    question: 'What uses credits?',
    answer:
      'An Auto Apply application is 4 credits, charged when it is submitted or when it stops because it needs details only you have. An Outreach email is 8 credits, given back if it bounces. Each AI tool use is 1 credit, such as tailoring a résumé, writing a cover letter or analysing your LinkedIn or Naukri profile. Interview Coach is priced by use: voice is 13 credits a minute; AI answers are priced by length and model (Luna cheapest, Opus most).',
  },
  {
    question: 'What is free?',
    answer:
      'Onboarding, job search, application status checks and help chat never use credits. Failed, closed and cancelled Auto Apply runs are free too. The Free plan also gives you, once per person, 3 Auto Apply applications, 3 Outreach emails, a short Interview Coach trial, 1 résumé and 1 cover letter.',
  },
  {
    question: 'Do credits roll over?',
    answer:
      'Plan credits last 30 days from when they arrive. Top up credits, which you can buy while a paid plan is active, last until that plan ends.',
  },
  {
    question: 'What happens when I run out of credits?',
    answer:
      'On a paid plan, buy a top up or move to a bigger plan from Billing. On Free, choose a plan to keep going.',
  },
  {
    question: 'How does quarterly billing work?',
    answer:
      'Quarterly saves 20%: you pay for three months at once, 2.4 times the monthly price. Your credits still arrive one month at a time, three times in the quarter.',
  },
  {
    question: 'Why do prices and credits differ by country?',
    answer:
      'India pays in rupees. Other lower income countries pay the rupee price converted to dollars and get the same credits as India. Everyone else pays the dollar price and gets more credits a month.',
  },
  {
    question: 'Can I upgrade or downgrade anytime?',
    answer:
      'Yes. Change your plan at any time from your dashboard. Upgrades take effect immediately; a downgrade starts when your current plan ends. Plans do not renew by themselves: we remind you by email 7, 3 and 1 days before the end, and you renew in one click.',
  },
  {
    question: 'Do I need a credit card for the Free plan?',
    answer:
      'No credit card required. Sign up, connect your account, and start using the free tools immediately.',
  },
]

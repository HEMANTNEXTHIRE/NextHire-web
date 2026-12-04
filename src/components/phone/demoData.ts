import type { CompanyCard, JobCard } from './SwipeDeck'

/* One made-up job seeker, used by every phone on the site so the story holds
   together: Aarav, a product manager looking at fintech, remote or Bengaluru/London. */

export const PERSONA = {
  first: 'Aarav',
  name: 'Aarav Mehta',
  role: 'Product Manager',
  years: 6,
  email: 'aarav.mehta@gmail.com',
  resume: 'Aarav_Mehta_Resume.pdf',
}

export const JOBS: JobCard[] = [
  { id: 'j-rzp', logo: 'razorpay', company: 'Razorpay', title: 'Senior Product Manager, Payments', meta: 'Bengaluru · Salary not listed', chips: ['payments', 'upi', 'b2b saas', '+3'], match: 86, tint: 'sage' },
  { id: 'j-wise', logo: 'wise', company: 'Wise', title: 'Product Manager, Cards', meta: 'London · £70k – £85k', chips: ['cards', 'fintech', 'remote ok'], match: 81, tint: 'periwinkle' },
  { id: 'j-plaid', logo: 'plaid', company: 'Plaid', title: 'Product Manager, Data', meta: 'Remote · Salary not listed', chips: ['apis', 'data', 'fintech', '+2'], match: 74, tint: 'peach' },
  { id: 'j-stripe', logo: 'stripe', company: 'Stripe', title: 'Product Manager, Billing', meta: 'Remote · Salary not listed', chips: ['billing', 'saas', 'payments'], match: 79, tint: 'sky' },
  { id: 'j-revolut', logo: 'revolut', company: 'Revolut', title: 'Senior PM, Lending', meta: 'London · Salary not listed', chips: ['lending', 'growth', '+4'], match: 72, tint: 'rose' },
]

export const COMPANIES: CompanyCard[] = [
  { id: 'c-rzp', logo: 'razorpay', company: 'Razorpay', domain: 'razorpay.com', place: 'Bengaluru, India', bestMatch: 'Senior Product Manager, Payments', chips: ['Financial services', '1,000+ people'], match: 86, tint: 'rose' },
  { id: 'c-wise', logo: 'wise', company: 'Wise', domain: 'wise.com', place: 'London, United Kingdom', bestMatch: 'Product Manager, Cards', chips: ['Financial services', '5,000+ people'], match: 81, tint: 'butter' },
  { id: 'c-stripe', logo: 'stripe', company: 'Stripe', domain: 'stripe.com', place: 'Remote', bestMatch: 'Product Manager, Billing', chips: ['Software', '5,000+ people'], match: 79, tint: 'lilac' },
  { id: 'c-phonepe', logo: 'phonepe', company: 'PhonePe', domain: 'phonepe.com', place: 'Bengaluru, India', bestMatch: 'Product Manager, Insurance', chips: ['Financial services', '5,000+ people'], match: 76, tint: 'aqua' },
]

/* The people step of the Recruiter Email Agent, for Razorpay */
export const PEOPLE = [
  { name: 'Priya Sharma', title: 'Talent Acquisition Lead', canEmail: true },
  { name: 'Rohan Iyer', title: 'Head of Product, Payments', canEmail: true },
  { name: 'Neha Kapoor', title: 'HR Business Partner', canEmail: true },
  { name: 'Vikram Rao', title: 'Recruiter', canEmail: false },
]

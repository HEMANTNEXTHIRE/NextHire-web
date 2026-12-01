/**
 * Pricing source-of-truth. Read by: PricingPageClient, llms.txt generator,
 * Offer schema, layout SoftwareApplication offer. Keep numbers here in sync
 * with the in-product billing system; everything else derives from this file.
 */

export type Region = 'IN' | 'LOWER_INCOME' | 'US'
export type BillingCycle = 'monthly' | 'quarterly'

export interface TierPrice {
  monthly: number
  quarterly: number       // per-month rate when billed quarterly
  quarterlyTotal: number  // single quarterly invoice
}

export interface CandidateTier {
  id: 'free' | 'starter' | 'lite' | 'pro' | 'max'
  name: string
  tagline: string
  description: string
  inr: TierPrice
  usd: TierPrice
  /** Credits a month. India and other lower-income countries get `india`, everyone else `world`. */
  credits: { india: number; world: number }
}

/** Quarterly is 20% off: monthly x 2.4 for three months. Credits still arrive one month at a time. */
const QUARTERLY_DISCOUNT_PERCENT = 20

export const CANDIDATE_TIERS: CandidateTier[] = [
  {
    id: 'free',
    name: 'Free',
    tagline: 'Try every tool once, free',
    description: 'Try NextHire',
    inr: { monthly: 0, quarterly: 0, quarterlyTotal: 0 },
    usd: { monthly: 0, quarterly: 0, quarterlyTotal: 0 },
    credits: { india: 0, world: 0 },
  },
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Every tool, for a light job search',
    description: 'Start your search',
    inr: { monthly: 499, quarterly: 399, quarterlyTotal: 1198 },
    usd: { monthly: 9.99, quarterly: 7.99, quarterlyTotal: 23.98 },
    credits: { india: 200, world: 400 },
  },
  {
    id: 'lite',
    name: 'Lite',
    tagline: 'Every tool, for an active job search',
    description: 'Speed up your job search',
    inr: { monthly: 999, quarterly: 799, quarterlyTotal: 2398 },
    usd: { monthly: 19.99, quarterly: 15.99, quarterlyTotal: 47.98 },
    credits: { india: 800, world: 1600 },
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'Every tool, with room for interviews',
    description: 'Apply, reach out and prepare',
    inr: { monthly: 3999, quarterly: 3199, quarterlyTotal: 9598 },
    usd: { monthly: 49.99, quarterly: 39.99, quarterlyTotal: 119.98 },
    credits: { india: 5000, world: 7000 },
  },
  {
    id: 'max',
    name: 'Max',
    tagline: 'Every tool, with the most credits',
    description: 'Put your search on autopilot',
    inr: { monthly: 4999, quarterly: 3999, quarterlyTotal: 11998 },
    usd: { monthly: 99.99, quarterly: 79.99, quarterlyTotal: 239.98 },
    credits: { india: 10000, world: 18000 },
  },
]

export const PAID_TIERS = CANDIDATE_TIERS.filter(t => t.id !== 'free')

export const QUARTERLY_SAVING = `Save ${QUARTERLY_DISCOUNT_PERCENT}%`

/** Credits each action costs. Must match the app's credit prices. */
export const CREDIT_PRICES = {
  autoApply: 4,      // per application
  outreach: 8,       // per email sent
  aiTool: 1,         // per use
  coachVoicePerMinute: 13,
}

/** Plan credits last this many days; top up credits last longer. */
export const PLAN_CREDIT_DAYS = 30
export const TOPUP_CREDIT_DAYS = 90

/** The Free plan, once per person and never refilled. */
export const FREE_PLAN = {
  applications: 3,
  outreachEmails: 3,
  resumes: 1,
  coverLetters: 1,
}

export function tierCredits(tier: Pick<CandidateTier, 'credits'>, region: Region): number {
  return region === 'US' ? tier.credits.world : tier.credits.india
}

/** Interview Coach voice time a number of credits buys, in plain words. */
export function coachTimeFor(credits: number): string {
  const minutes = Math.floor(credits / CREDIT_PRICES.coachVoicePerMinute)
  if (minutes < 120) return `${minutes} minutes`
  return `about ${Math.floor(minutes / 60)} hours`
}

/** Feature lines for a plan card, in the visitor's band. */
export function planFeatures(tier: CandidateTier, region: Region): string[] {
  if (tier.id === 'free') {
    return [
      `${FREE_PLAN.applications} Auto Apply applications and ${FREE_PLAN.outreachEmails} Outreach emails`,
      `${FREE_PLAN.resumes} résumé, ${FREE_PLAN.coverLetters} cover letter and a short Interview Coach trial`,
      'Once per person. Job search and Job Tracker stay free',
    ]
  }
  const credits = tierCredits(tier, region)
  return [
    `${credits.toLocaleString('en-US')} credits a month`,
    `About ${Math.floor(credits / CREDIT_PRICES.autoApply).toLocaleString('en-US')} applications, or any mix of tools`,
    'Every tool: Auto Apply, Outreach, Interview Coach and AI tools',
  ]
}

export const CHECKOUT_URL = 'https://app.nexthireconsulting.com'

/** Public, no sign-in: the visitor's country from IPinfo, the lookup checkout uses. */
export const COUNTRY_URL = `${CHECKOUT_URL}/api/discount/available`

/** Rupees per dollar for the lower-income list. Same as PricingRegion.INR_PER_USD in the app. */
export const INR_PER_USD = 94

/**
 * World Bank FY27 low and lower-middle income countries. They pay India's list
 * converted to dollars. Must match PricingRegion.LOWER_INCOME_COUNTRIES in the app.
 */
export const LOWER_INCOME_COUNTRIES = new Set([
  // Low income
  'AF', 'BF', 'BI', 'CD', 'CF', 'ER', 'ET', 'GM', 'GW', 'KP', 'LR', 'MG', 'ML', 'MW', 'MZ', 'NE',
  'RW', 'SD', 'SL', 'SO', 'SS', 'SY', 'TD', 'UG', 'YE',
  // Lower-middle income
  'AO', 'BD', 'BJ', 'BO', 'BT', 'CG', 'CI', 'CM', 'DJ', 'EG', 'GH', 'GN', 'HN', 'HT', 'IN', 'KE',
  'KG', 'KH', 'KI', 'KM', 'LA', 'LB', 'LS', 'MA', 'MM', 'MN', 'MR', 'NA', 'NG', 'NI', 'NP', 'PG',
  'PK', 'PS', 'SB', 'SN', 'ST', 'SZ', 'TG', 'TJ', 'TL', 'TN', 'TZ', 'UZ', 'VU', 'ZM', 'ZW',
])

/** `band` is the app's own answer (LOWER_INCOME or STANDARD); the local list is the fallback. */
export function regionFor(countryCode: string | null | undefined, band?: string | null): Region {
  const cc = (countryCode ?? '').toUpperCase()
  if (cc === 'IN') return 'IN'
  if (band === 'LOWER_INCOME') return 'LOWER_INCOME'
  if (band === 'STANDARD') return 'US'
  return LOWER_INCOME_COUNTRIES.has(cc) ? 'LOWER_INCOME' : 'US'
}

const inrToUsd = (inr: number) => Math.round((inr * 100) / INR_PER_USD) / 100

export function tierPrice(tier: Pick<CandidateTier, 'inr' | 'usd'>, region: Region): TierPrice {
  if (region === 'IN') return tier.inr
  if (region === 'LOWER_INCOME') {
    const quarterlyTotal = inrToUsd(tier.inr.quarterlyTotal)
    return {
      monthly: inrToUsd(tier.inr.monthly),
      quarterly: Math.round((quarterlyTotal * 100) / 3) / 100,
      quarterlyTotal,
    }
  }
  return tier.usd
}

export function currencyFor(region: Region): { code: 'INR' | 'USD'; symbol: '₹' | '$' } {
  return region === 'IN' ? { code: 'INR', symbol: '₹' } : { code: 'USD', symbol: '$' }
}

/** Used by Offer schema and llms.txt. Returns one Offer per tier per region. */
export function offerSchemaItems() {
  const items: Array<{
    name: string
    priceCurrency: 'USD' | 'INR'
    price: number
    region: Region
    description: string
  }> = []
  for (const tier of CANDIDATE_TIERS) {
    for (const region of ['US', 'IN'] as Region[]) {
      const price = tierPrice(tier, region)
      const { code } = currencyFor(region)
      items.push({
        name: `${tier.name} (${region === 'IN' ? 'India' : 'Global'})`,
        priceCurrency: code,
        price: price.monthly,
        region,
        description: tier.tagline,
      })
    }
  }
  return items
}

/* Plain constants (no 'use client'), so server components can read them too. */

export const LOGO = (name: string) => `/company-logos/${name}.png`

/* The app's 12 card tints (frontend/src/components/autoApply/JobCard.jsx) */
export const TINT = {
  mint: '#e7f5ec',
  peach: '#fdeee0',
  periwinkle: '#ecebfc',
  rose: '#fce9ef',
  sky: '#e5f1fc',
  butter: '#f9f2d7',
  sage: '#eef3e0',
  lilac: '#f4eafa',
  aqua: '#dff3f1',
  coral: '#fdece4',
} as const
export type Tint = keyof typeof TINT

import Link from 'next/link'
import type { Metadata } from 'next'
import { LogoMark } from '@/components/brand/Logo'

export const metadata: Metadata = {
  title: 'Page not found | NextHire',
  description: "The page you're looking for doesn't exist. Find your next job with NextHire.",
}

export default function NotFound() {
  return (
    <section className="nh-404">
      <div className="nh-container nh-404__in">
        <span className="nh-404__mark"><LogoMark size={44} colorful /></span>
        <p className="nh-404__code">404</p>
        <h1 className="nh-display nh-404__title">This page swiped left.</h1>
        <p className="nh-404__sub">It moved, or it never existed. Your next job is still out there.</p>
        <div className="nh-404__actions">
          <Link href="/" className="nh-btn nh-btn--primary nh-btn--lg">Go home</Link>
          <Link href="/contact-us" className="nh-btn nh-btn--secondary nh-btn--lg">Contact us</Link>
        </div>
      </div>
    </section>
  )
}

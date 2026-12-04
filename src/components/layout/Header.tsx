'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  toggleMobileMenu,
  setActiveDropdown,
  setScrolled,
  closeMobileMenu,
} from '@/store/slices/navSlice'
import Logo from '@/components/brand/Logo'

const APP_URL = 'https://app.nexthireconsulting.com'
/* Log in opens the app's home for now. The app's own /login (straight to the Sign in screen)
   is on the nexthire branch feat/www-login-hint; switch this to `${APP_URL}/login` once that
   is deployed. Job seekers, the RM team and company users all sign in to the same app. */
const LOGIN_URL = APP_URL

/* Cal.com popup, wired site-wide by CalInit */
const CAL_ATTRS = {
  'data-cal-namespace': '30min',
  'data-cal-link': 'hemant-nexthire/30min',
  'data-cal-config': '{"layout":"month_view"}',
} as const

type MenuKey = 'candidates' | 'companies'

type Feature = { title: string; desc: string; href: string }

const MENUS: Record<MenuKey, { title: string; desc: string; overview: string; overviewLabel: string; features: Feature[] }> = {
  candidates: {
    title: 'For job seekers',
    desc: 'Swipe right on the jobs you want. NextHire applies, then emails the people hiring from your Gmail.',
    overview: '/',
    overviewLabel: 'How NextHire works',
    features: [
      { title: 'Recruiter Email Agent', desc: 'Emails recruiters and hiring managers from your own Gmail.', href: `${APP_URL}/ai-outreach` },
      { title: 'Auto Apply', desc: 'Fills in applications on company career sites for you.', href: `${APP_URL}/auto-apply` },
      { title: 'Interview Coach', desc: 'Strong answers on your screen during a live interview.', href: `${APP_URL}/interview-copilot` },
      { title: 'Resume Builder', desc: 'A clean resume, and a version for every role.', href: `${APP_URL}/resume/builder` },
      { title: 'Profile Optimizer', desc: 'Rewrites your profiles so recruiters find you.', href: `${APP_URL}/profile/linkedin` },
      { title: 'Job Tracker', desc: 'Every application and reply in one place.', href: `${APP_URL}/tracker` },
    ],
  },
  companies: {
    title: 'For hiring teams',
    desc: 'AI agents for sourcing, screening and outreach, so your team only meets finalists.',
    overview: '/companies',
    overviewLabel: 'NextHire for companies',
    features: [
      { title: 'AI Sourcing', desc: 'Describe the role in plain words and get a ranked shortlist.', href: '/companies#companies-platform' },
      { title: 'AI Phone Screening', desc: 'Structured screens the moment candidates apply.', href: '/companies#companies-platform' },
      { title: 'AI Video Interviewer', desc: 'Async video interviews, scored and ranked.', href: '/companies#companies-platform' },
      { title: 'SMS Engagement', desc: 'Qualify, nudge and schedule by text.', href: '/companies#companies-platform' },
      { title: 'AI Outreach', desc: 'Personal, multi-step sequences to candidates.', href: '/companies#companies-platform' },
      { title: 'ATS integrations', desc: 'Shortlists and scores synced to your ATS.', href: '/companies#companies-integrations' },
    ],
  },
}

const NAV: Array<{ key: string; label: string; href: string; menu?: MenuKey; plain?: boolean }> = [
  { key: 'why', label: 'Why NextHire', href: '/why' },
  { key: 'candidates', label: 'Job seekers', href: '/', menu: 'candidates' },
  { key: 'companies', label: 'Companies', href: '/companies', menu: 'companies' },
  /* /jobs/ is served from the job pages bucket, not a Next route: a plain <a>, so the
     browser loads it instead of Next fetching a payload that does not exist */
  { key: 'jobs', label: 'Jobs', href: '/jobs/', plain: true },
  { key: 'pricing', label: 'Pricing', href: '/pricing' },
  { key: 'blog', label: 'Blog', href: '/blog' },
]

const MOBILE_EXTRA = [
  { label: 'Success stories', href: '/success-story' },
  { label: 'Contact us', href: '/contact-us' },
]

export default function Header() {
  const dispatch = useAppDispatch()
  const { isOpen, activeDropdown, isScrolled } = useAppSelector((s) => s.nav)
  const ref = useRef<HTMLElement>(null)
  const pathname = usePathname() ?? '/'
  const [sub, setSub] = useState<MenuKey | null>(null)
  /* Recruiters on the companies pages get the demo, not the candidate free plan */
  const forCompanies = pathname.startsWith('/companies')

  const isCurrent = (href: string) => {
    const path = href.replace(/\/$/, '')
    return path === '' ? pathname === '/' : pathname === path || pathname.startsWith(`${path}/`)
  }

  /* Phone bar CTA: hidden while the page's own hero button is on screen, so the bar
     stays [Logo … ☰]; it slides in once that button scrolls away (or, on pages with no
     marked hero CTA, after the first scroll), so the main action is never out of reach. */
  const [barCta, setBarCta] = useState(false)
  useEffect(() => {
    setBarCta(false)
    const heroCta = document.querySelector('[data-hero-cta]')
    if (heroCta && typeof IntersectionObserver !== 'undefined') {
      const io = new IntersectionObserver(([entry]) => {
        setBarCta(!entry.isIntersecting && entry.boundingClientRect.bottom < 0)
      })
      io.observe(heroCta)
      return () => io.disconnect()
    }
    const onScroll = () => setBarCta(window.scrollY > 320)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    if (!isOpen) setSub(null)
  }, [isOpen])

  useEffect(() => {
    dispatch(closeMobileMenu())
    dispatch(setActiveDropdown(null))
  }, [pathname, dispatch])

  useEffect(() => {
    const onScroll = () => dispatch(setScrolled(window.scrollY > 8))
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [dispatch])

  /* Outside click and Escape close whatever is open */
  useEffect(() => {
    if (!isOpen && !activeDropdown) return
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        dispatch(closeMobileMenu())
        dispatch(setActiveDropdown(null))
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dispatch(closeMobileMenu())
        dispatch(setActiveDropdown(null))
      }
    }
    const id = window.setTimeout(() => document.addEventListener('mousedown', onDown), 0)
    document.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(id)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [isOpen, activeDropdown, dispatch])

  /* Lock the page behind the phone menu */
  useEffect(() => {
    document.body.classList.toggle('mobile-menu-open', isOpen)
    return () => document.body.classList.remove('mobile-menu-open')
  }, [isOpen])

  const openMenu = activeDropdown === 'candidates' || activeDropdown === 'companies' ? (activeDropdown as MenuKey) : null
  const close = () => {
    dispatch(closeMobileMenu())
    dispatch(setActiveDropdown(null))
  }

  return (
    <header
      ref={ref}
      className={[
        'nh-hd',
        isScrolled ? 'is-scrolled' : '',
        isOpen ? 'is-open' : '',
        openMenu ? 'is-menu' : '',
      ].filter(Boolean).join(' ')}
    >
      <div className="nh-hd__bar">
        <div className="nh-container nh-hd__row">
          <Link href="/" className="nh-hd__logo" aria-label="NextHire home" onClick={close}>
            <Logo size={21} />
          </Link>

          <nav className="nh-hd__nav" aria-label="Main">
            {NAV.map((item) =>
              item.menu ? (
                <button
                  key={item.key}
                  type="button"
                  className={`nh-hd__link${openMenu === item.menu ? ' is-on' : ''}`}
                  aria-expanded={openMenu === item.menu}
                  aria-controls="nh-hd-panel"
                  onClick={() => dispatch(setActiveDropdown(openMenu === item.menu ? null : item.menu!))}
                >
                  {item.label}
                  <svg width="9" height="9" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              ) : item.plain ? (
                <a key={item.key} href={item.href} className="nh-hd__link" aria-current={isCurrent(item.href) ? 'page' : undefined}>
                  {item.label}
                </a>
              ) : (
                <Link key={item.key} href={item.href} className="nh-hd__link" aria-current={isCurrent(item.href) ? 'page' : undefined} onClick={close}>
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="nh-hd__actions">
            <a href={LOGIN_URL} className="nh-hd__login">Log in</a>
            <PrimaryCta forCompanies={forCompanies} className="nh-btn nh-btn--primary nh-btn--sm" onClick={close} />
          </div>

          <div className={`nh-hd__barcta${barCta && !isOpen ? ' is-on' : ''}`}>
            <PrimaryCta forCompanies={forCompanies} className="nh-btn nh-btn--primary nh-btn--sm" onClick={close} />
          </div>

          <button
            type="button"
            className="nh-hd__burger"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="nh-hd-sheet"
            onClick={() => dispatch(toggleMobileMenu())}
          >
            <span /><span />
          </button>
        </div>
      </div>

      {/* Desktop: one panel under the bar for whichever menu is open */}
      <div id="nh-hd-panel" className="nh-hd__panel" hidden={!openMenu}>
        {openMenu && (
          <div className="nh-container nh-hd__panelgrid">
            <div className="nh-hd__intro">
              <p className="nh-hd__introtitle">{MENUS[openMenu].title}</p>
              <p className="nh-hd__introdesc">{MENUS[openMenu].desc}</p>
              <Link href={MENUS[openMenu].overview} className="nh-hd__more" onClick={close}>
                {MENUS[openMenu].overviewLabel}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </div>
            <ul className="nh-hd__features">
              {MENUS[openMenu].features.map((f) => (
                <li key={f.title}>
                  <FeatureLink f={f} onClick={close} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Phones and tablets: a full-screen sheet */}
      <div id="nh-hd-sheet" className="nh-hd__sheet" hidden={!isOpen}>
        {sub ? (
          <div className="nh-hd__sub">
            <button type="button" className="nh-hd__back" onClick={() => setSub(null)} autoFocus>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
              Back
            </button>
            <p className="nh-hd__subtitle">{MENUS[sub].title}</p>
            <ul className="nh-hd__sublist">
              {MENUS[sub].features.map((f) => (
                <li key={f.title}><FeatureLink f={f} onClick={close} /></li>
              ))}
            </ul>
            <Link href={MENUS[sub].overview} className="nh-hd__more" onClick={close}>
              {MENUS[sub].overviewLabel}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </Link>
          </div>
        ) : (
          <>
            <ul className="nh-hd__mlist">
              {NAV.map((item) => (
                <li key={item.key}>
                  {item.menu ? (
                    <button type="button" className="nh-hd__mlink" onClick={() => setSub(item.menu!)}>
                      {item.label}
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                    </button>
                  ) : item.plain ? (
                    <a href={item.href} className="nh-hd__mlink">{item.label}</a>
                  ) : (
                    <Link href={item.href} className="nh-hd__mlink" aria-current={isCurrent(item.href) ? 'page' : undefined} onClick={close}>{item.label}</Link>
                  )}
                </li>
              ))}
            </ul>
            <ul className="nh-hd__mextra">
              {MOBILE_EXTRA.map((l) => (
                <li key={l.href}><Link href={l.href} onClick={close}>{l.label}</Link></li>
              ))}
            </ul>
          </>
        )}
        <div className="nh-hd__mactions">
          <PrimaryCta forCompanies={forCompanies} className="nh-btn nh-btn--primary nh-btn--lg nh-btn--block" onClick={close} />
          <a href={LOGIN_URL} className="nh-btn nh-btn--secondary nh-btn--lg nh-btn--block" onClick={close}>Log in</a>
        </div>
      </div>
    </header>
  )
}

function FeatureLink({ f, onClick }: { f: Feature; onClick: () => void }) {
  const inner = (
    <>
      <span className="nh-hd__ftitle">{f.title}</span>
      <span className="nh-hd__fdesc">{f.desc}</span>
    </>
  )
  return f.href.startsWith('http') ? (
    <a href={f.href} target="_blank" rel="noopener noreferrer" className="nh-hd__feature" onClick={onClick}>{inner}</a>
  ) : (
    <Link href={f.href} className="nh-hd__feature" onClick={onClick}>{inner}</Link>
  )
}

/* The one main action: the free plan for candidates, a demo for recruiters */
function PrimaryCta({ forCompanies, className, onClick }: { forCompanies: boolean; className: string; onClick?: () => void }) {
  if (forCompanies) {
    return (
      <a
        href="#"
        className={className}
        {...CAL_ATTRS}
        onClick={(e) => {
          e.preventDefault()
          onClick?.()
        }}
      >
        Book a demo
      </a>
    )
  }
  return (
    <a href={APP_URL} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
      Start free
    </a>
  )
}

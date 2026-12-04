'use client'
import React from 'react'

/* A phone running the NextHire app, drawn from the real mobile app
   (app.nexthireconsulting.com on a phone): avatar + search + one action on top,
   five tabs at the bottom, pastel job and company cards with a cyan match pill.
   The app's own colours live in --app-* variables on .nh-app (globals.css), so the
   phone looks like the product, while the site around it keeps the site palette. */

import { LOGO } from './appTokens'

/* ── Device ───────────────────────────────────────────── */

export function PhoneFrame({
  scale = 1,
  children,
  className = '',
}: { scale?: number; children: React.ReactNode; className?: string }) {
  return (
    <div className={`nh-phone-slot ${className}`} style={{ width: 316 * scale, height: 640 * scale }}>
      <div className="nh-phone" style={{ transform: `scale(${scale})` }}>
        <div className="nh-phone__screen nh-app">
          <div className="nh-phone__bar" aria-hidden="true">
            <span>9:41</span>
            <span className="nh-phone__island" />
            <span className="nh-phone__icons"><i /><i /></span>
          </div>
          {children}
          <span className="nh-phone__home" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}

/* ── App chrome ───────────────────────────────────────── */

type TopAction = 'applied' | 'emails' | 'bell'

function TopIcon({ kind }: { kind: TopAction }) {
  if (kind === 'emails') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-6l-2 3h-4l-2-3H2" /><path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z" />
      </svg>
    )
  }
  if (kind === 'bell') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 01-3.46 0" />
      </svg>
    )
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" />
    </svg>
  )
}

export function AppTopBar({
  search,
  action,
  label,
  badge,
}: { search: string; action: TopAction; label: string; badge?: string }) {
  return (
    <div className="nh-app__top">
      <span className="nh-app__me" aria-hidden="true">A</span>
      <span className="nh-app__search">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
        {search}
      </span>
      <span className="nh-app__action">
        <span className="nh-app__actionicon">
          <TopIcon kind={action} />
          {badge && <b>{badge}</b>}
        </span>
        {label}
      </span>
    </div>
  )
}

export type AppTab = 'home' | 'apply' | 'email' | 'coach' | 'more'

const TABS: Array<{ key: AppTab; label: string; d: React.ReactNode }> = [
  { key: 'home', label: 'Home', d: <path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1z" /> },
  { key: 'apply', label: 'Auto Apply', d: <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /> },
  { key: 'email', label: 'Email Agent', d: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 7l10 6 10-6" /></> },
  { key: 'coach', label: 'Coach', d: <><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 10a7 7 0 0014 0M12 17v4" /></> },
  { key: 'more', label: 'More', d: <><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></> },
]

export function AppTabBar({ active }: { active: AppTab }) {
  return (
    <nav className="nh-app__tabs" aria-hidden="true">
      {TABS.map((t) => (
        <span key={t.key} className={t.key === active ? 'is-on' : ''}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill={t.key === active && (t.key === 'home' || t.key === 'apply') ? 'currentColor' : 'none'} strokeWidth={t.key === active ? 2.2 : 1.8} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">{t.d}</svg>
          {t.label}
        </span>
      ))}
    </nav>
  )
}

/* ── Small parts ──────────────────────────────────────── */

export function MatchPill({ value, soft = false }: { value: number; soft?: boolean }) {
  return <span className={`nh-app__match${soft ? ' is-soft' : ''}`}>{value}% match</span>
}

export function LogoTile({ logo, size = 30 }: { logo: string; size?: number }) {
  return (
    <span className="nh-app__logo" style={{ width: size, height: size, borderRadius: size * 0.28 }}>
      <img src={LOGO(logo)} alt="" draggable={false} />
    </span>
  )
}

const AVATAR_TINTS = ['#7c35a5', '#175e9e', '#a33f1c', '#0b6e66', '#4a3fbd', '#96490f']
export function Avatar({ name, size = 30 }: { name: string; size?: number }) {
  const initials = name.split(' ').map((p) => p[0]).join('').slice(0, 2)
  const bg = AVATAR_TINTS[name.length % AVATAR_TINTS.length]
  return (
    <span className="nh-app__avatar" style={{ width: size, height: size, background: bg, fontSize: size * 0.38 }} aria-hidden="true">
      {initials}
    </span>
  )
}

export function LinkedInBadge() {
  return (
    <svg className="nh-app__in" width="13" height="13" viewBox="0 0 24 24" aria-label="LinkedIn">
      <rect width="24" height="24" rx="3" fill="#0a66c2" />
      <path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 014 0v4M11 10v7" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

export function SendIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M22 2L2 9.5l8 3.5 3.5 8L22 2z" /></svg>
  )
}

export function MailIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="4" width="20" height="16" rx="3" /><path d="M3 7l9 6 9-6" stroke="var(--app-cyan, #0fddcc)" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>
  )
}

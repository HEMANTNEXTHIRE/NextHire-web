'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import posthog from 'posthog-js'
import { PRODUCTS, STORIES, type Product, type Story } from '@/lib/stories'

/* The Wall of love: a calm masonry of real stories, filterable by product.
   Cards rise in softly as they enter the screen. */

const TINTS = ['#e4f0eb', '#fde7ec', '#e4eefc', '#fdf0de', '#ece8fb', '#e3f4f7']

const initials = (n: string) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase()

function Card({ s, i }: { s: Story; i: number }) {
  const ref = useRef<HTMLElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    if (r.top < window.innerHeight * 0.95) { setSeen(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const meta = [s.role, s.company].filter(Boolean).join(' · ')
  const foot = [s.source, s.date].filter(Boolean).join(' · ')

  return (
    <article ref={ref} className={`nh-wall__card${seen ? ' is-in' : ''}`} style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
      {(s.product || s.outcome) && (
        <div className="nh-wall__tags">
          {s.outcome && <span className="nh-wall__outcome">{s.outcome}</span>}
          {s.product && <span className="nh-wall__product">{s.product}</span>}
        </div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {s.image && <img className="nh-wall__shot" src={s.image} alt={`Message from ${s.name}`} loading="lazy" />}
      {s.quote && <p className="nh-wall__quote">{s.quote}</p>}
      <footer className="nh-wall__who">
        <span className="nh-wall__avatar" style={{ background: TINTS[i % TINTS.length] }} aria-hidden="true">{initials(s.name)}</span>
        <span>
          <b>{s.name}</b>
          {meta && <i>{meta}</i>}
          {foot && <em>{foot}</em>}
        </span>
      </footer>
    </article>
  )
}

export default function StoryWall() {
  const [filter, setFilter] = useState<Product | 'All'>('All')

  /* Only show chips for products that have at least one story */
  const chips = useMemo(() => ['All' as const, ...PRODUCTS.filter((p) => STORIES.some((s) => s.product === p))], [])
  const list = filter === 'All' ? STORIES : STORIES.filter((s) => s.product === filter)

  return (
    <>
      <div className="nh-wall__chips" role="tablist" aria-label="Filter stories by product">
        {chips.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={filter === c}
            className={filter === c ? 'is-on' : ''}
            onClick={() => { setFilter(c); posthog.capture('Stories Filtered', { product: c }) }}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="nh-wall__grid" key={filter}>
        {list.map((s, i) => <Card key={`${s.name}-${i}`} s={s} i={i} />)}
      </div>

      <p className="nh-wall__share">
        Got a story of your own? <a href="mailto:support@nexthireconsulting.com?subject=My%20NextHire%20story" className="nh-link">Send it to us</a>
      </p>
    </>
  )
}

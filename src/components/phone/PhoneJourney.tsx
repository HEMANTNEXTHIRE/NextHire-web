'use client'

import React, { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PhoneFrame } from './AppPhone'

/* One phone for the top of the home page. Each section marks where its phone sits with
   a <PhoneSlot>. A single fixed phone glides from slot to slot as you scroll, growing or
   shrinking to fit, and its screen cross-fades to that section's content. Each slot's
   content is portalled into the phone, so it keeps its own state and context (films,
   swipe decks, the story's step). Without a <PhoneJourney> around it, a slot is just a
   normal phone. A slot can also be a laptop: the device then morphs on the way, the
   bezel thinning, the screen widening and a keyboard deck sliding out beneath it. */

const W = 316
const H = 640
/* Phone screen inside its 9px bezel */
const PW = 298
const PH = 622
/* A laptop screen is laid out at 960×600 and scaled to fit */
export const LW = 960
export const LH = 600
const LAPTOP_RATIO = 0.6355 // outer height / width: a 16:10 screen plus its bezel

type Kind = 'phone' | 'laptop'
type Slot = { el: HTMLElement; order: number; kind: Kind; pin?: React.RefObject<HTMLElement | null> }
type Ctx = {
  register: (id: string, slot: Slot) => () => void
  layers: Record<string, HTMLElement>
}
const JourneyCtx = createContext<Ctx | null>(null)

export function PhoneJourney({ children }: { children: React.ReactNode }) {
  const slots = useRef(new Map<string, Slot>())
  const [ids, setIds] = useState<string[]>([])
  const layerEls = useRef<Record<string, HTMLDivElement | null>>({})
  const [layers, setLayers] = useState<Record<string, HTMLElement>>({})
  const devRef = useRef<HTMLDivElement>(null)
  const phoneGroup = useRef<HTMLDivElement>(null)
  const lapGroup = useRef<HTMLDivElement>(null)
  const baseRef = useRef<HTMLDivElement>(null)
  const [kinds, setKinds] = useState<Record<string, Kind>>({})

  const sync = () => {
    const entries = [...slots.current.entries()].sort((a, b) => a[1].order - b[1].order)
    const next = entries.map(([id]) => id)
    setIds((prev) => (prev.join('|') === next.join('|') ? prev : next))
    setKinds((prev) => {
      const k: Record<string, Kind> = {}
      entries.forEach(([id, sl]) => { k[id] = sl.kind })
      return JSON.stringify(k) === JSON.stringify(prev) ? prev : k
    })
  }

  const register = useCallback((id: string, slot: Slot) => {
    slots.current.set(id, slot)
    sync()
    return () => { slots.current.delete(id); sync() }
  }, [])

  /* Hand each slot its layer once the layer divs exist */
  useLayoutEffect(() => {
    const next: Record<string, HTMLElement> = {}
    ids.forEach((id) => { const el = layerEls.current[id]; if (el) next[id] = el })
    setLayers((prev) => {
      const same = Object.keys(next).length === Object.keys(prev).length && Object.keys(next).every((k) => prev[k] === next[k])
      return same ? prev : next
    })
  }, [ids, kinds])

  const ctx = useMemo(() => ({ register, layers }), [register, layers])

  /* Place the phone: between two slots' resting scroll positions, ease from one to the next */
  useEffect(() => {
    let raf = 0
    const tick = () => {
      raf = 0
      const dev = devRef.current
      const list = ids.map((id) => ({ id, s: slots.current.get(id) })).filter((x): x is { id: string; s: Slot } => !!x.s)
      if (!dev || !list.length) return
      const sy = window.scrollY
      const vh = window.innerHeight
      const max = document.documentElement.scrollHeight - vh
      const m = list.map(({ id, s }) => {
        const r = s.el.getBoundingClientRect()
        const pin = s.pin?.current
        /* A pinned slot rests from the moment its panel sticks until it lets go */
        const pr = pin?.getBoundingClientRect()
        const start = pr ? pr.top + sy : r.top + sy + r.height / 2 - vh / 2
        const end = pr ? start + Math.max(0, pr.height - vh) : start
        const c = (v: number) => Math.max(0, Math.min(max, v))
        return { id, r, kind: s.kind, start: c(start), end: c(end) }
      })
      let i = 0
      let e = 0
      const last = m.length - 1
      if (sy >= m[last].start) i = last
      else if (sy > m[0].end) {
        i = m.findIndex((x, k) => k < last && sy >= x.start && sy < m[k + 1].start)
        if (i < 0) i = 0
        if (sy > m[i].end) {
          const k = (sy - m[i].end) / Math.max(1, m[i + 1].start - m[i].end)
          e = k * k * (3 - 2 * k)
        }
      }
      const A = m[i]
      const B = m[i + 1] ?? m[i]
      const a = A.r
      const b = B.r
      const x = a.left + (b.left - a.left) * e
      const y = a.top + (b.top - a.top) * e
      const w = a.width + (b.width - a.width) * e
      const h = a.height + (b.height - a.height) * e

      /* 0 = phone, 1 = laptop */
      const ka = A.kind === 'laptop' ? 1 : 0
      const kb = B.kind === 'laptop' ? 1 : 0
      const morph = ka + (kb - ka) * e
      const pad = (9 * (w / W)) * (1 - morph) + w * 0.014 * morph
      const rad = (54 * (w / W)) * (1 - morph) + w * 0.03 * morph
      const sw = w - pad * 2
      const sh = h - pad * 2
      /* Mid-morph the screen's shape is between the two; keep each picture centred in it */
      /* Each picture fits inside the screen (never stretched past it) and sits centred */
      const ps = morph < 0.001 ? sw / PW : Math.min(sw / PW, sh / PH)
      const ls = morph > 0.999 ? sw / LW : Math.min(sw / LW, sh / LH)
      const phoneX = (sw - PW * ps) / 2
      const phoneY = (sh - PH * ps) / 2
      const lapX = (sw - LW * ls) / 2
      const lapY = (sh - LH * ls) / 2
      dev.style.transform = `translate3d(${x}px, ${y}px, 0)`
      dev.style.width = `${w}px`
      dev.style.height = `${h}px`
      dev.style.setProperty('--pad', `${pad}px`)
      dev.style.setProperty('--rad', `${rad}px`)
      dev.style.opacity = '1'
      const lapOp = Math.min(1, Math.max(0, (morph - 0.5) / 0.14))
      const phoneOp = 1 - Math.min(1, Math.max(0, (morph - 0.36) / 0.14))
      if (phoneGroup.current) {
        phoneGroup.current.style.transform = `translate(${phoneX}px, ${phoneY}px) scale(${ps})`
        phoneGroup.current.style.opacity = String(phoneOp)
        phoneGroup.current.style.visibility = phoneOp > 0.001 ? 'visible' : 'hidden'
      }
      if (lapGroup.current) {
        lapGroup.current.style.transform = `translate(${lapX}px, ${lapY}px) scale(${ls})`
        lapGroup.current.style.opacity = String(lapOp)
        lapGroup.current.style.visibility = lapOp > 0.001 ? 'visible' : 'hidden'
      }
      if (baseRef.current) {
        baseRef.current.style.opacity = String(morph)
        baseRef.current.style.transform = `translateX(-50%) scaleX(${0.6 + 0.4 * morph})`
      }

      /* The old screen fades out, then the new one fades in: never two at once */
      const out = Math.min(1, Math.max(0, (e - 0.34) / 0.14))
      const inn = Math.min(1, Math.max(0, (e - 0.52) / 0.14))
      m.forEach(({ id }, k) => {
        const el = layerEls.current[id]
        if (!el) return
        const o = k === i ? 1 - out : k === i + 1 ? inn : 0
        el.style.opacity = String(o)
        el.style.visibility = o > 0.001 ? 'visible' : 'hidden'
      })
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(tick) }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(on) : null
    ro?.observe(document.body)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      ro?.disconnect()
    }
  }, [ids])

  return (
    <JourneyCtx.Provider value={ctx}>
      {children}
      <div className="nh-journey">
        <div ref={devRef} className="nh-dev" style={{ opacity: 0 }}>
          <div className="nh-dev__screen">
            <div ref={phoneGroup} className="nh-phone__screen nh-app nh-dev__phone" style={{ width: PW, height: PH }}>
              <div className="nh-phone__bar" aria-hidden="true">
                <span>9:41</span>
                <span className="nh-phone__island" />
                <span className="nh-phone__icons"><i /><i /></span>
              </div>
              <div className="nh-journey__layers">
                {ids.filter((id) => kinds[id] !== 'laptop').map((id) => (
                  <div key={id} ref={(el) => { layerEls.current[id] = el }} className="nh-journey__layer" data-layer={id} />
                ))}
              </div>
              <span className="nh-phone__home" aria-hidden="true" />
            </div>
            <div ref={lapGroup} className="nh-dev__laptop" style={{ width: LW, height: LH }}>
              {ids.filter((id) => kinds[id] === 'laptop').map((id) => (
                <div key={id} ref={(el) => { layerEls.current[id] = el }} className="nh-journey__layer" data-layer={id} />
              ))}
            </div>
          </div>
          <div ref={baseRef} className="nh-dev__base" aria-hidden="true" />
        </div>
      </div>
    </JourneyCtx.Provider>
  )
}

export function PhoneSlot({
  id,
  order,
  scale,
  kind = 'phone',
  width,
  pin,
  className = '',
  children,
}: {
  id: string
  order: number
  scale: number
  /* A laptop slot is sized by width; its height follows the laptop's shape */
  kind?: Kind
  width?: number
  /* For a slot inside a sticky panel: the element whose top marks where it comes to rest */
  pin?: React.RefObject<HTMLElement | null>
  className?: string
  children: React.ReactNode
}) {
  const j = useContext(JourneyCtx)
  const register = j?.register
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!register || !ref.current) return
    return register(id, { el: ref.current, order, kind, pin })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [register, id, order, kind])

  const lw = width ?? LW * scale
  const size = kind === 'laptop' ? { width: lw, height: lw * LAPTOP_RATIO } : { width: W * scale, height: H * scale }

  if (!j) {
    if (kind === 'laptop') return <div className={`nh-laptop-slot ${className}`} style={size}>{children}</div>
    return <PhoneFrame scale={scale} className={className}>{children}</PhoneFrame>
  }

  const layer = j.layers[id]
  return (
    <div ref={ref} className={`nh-phone-slot nh-phone-slot--journey ${kind === 'laptop' ? 'nh-phone-slot--laptop ' : ''}${className}`} style={size}>
      {layer ? createPortal(children, layer) : null}
    </div>
  )
}

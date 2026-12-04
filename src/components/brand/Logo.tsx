/* NextHire logo. The mark is the original four staggered slabs (a stack of cards),
   redrawn as clean geometry; the wordmark is set in Inter, so it renders the same in
   every browser. (The old SVG wordmark was live text in Arial Rounded MT Bold, a font
   the site never loaded, so each browser drew it in whatever it had.) */

const SLABS = [
  'M2.2 0.8 H24.6 L27.6 6.6 H0.6 Z',
  'M12.4 9.2 H36.8 L39.4 15 H10.8 Z',
  'M0.6 17.6 H25.8 L24.2 23.4 H3.6 Z',
  'M12.4 26 H36.8 L39.4 31.8 H10.8 Z',
]
const COLORS = ['#2eb47c', '#3bc6ef', '#e0205b', '#ebb22c']

export function LogoMark({
  size = 26,
  color = 'currentColor',
  colorful = false,
}: { size?: number; color?: string; colorful?: boolean }) {
  return (
    <svg
      width={(size * 40) / 32.6}
      height={size}
      viewBox="0 0 40 32.6"
      aria-hidden="true"
      focusable="false"
      className="nh-logo__mark"
    >
      {SLABS.map((d, i) => {
        const c = colorful ? COLORS[i] : color
        return <path key={d} d={d} fill={c} stroke={c} strokeWidth="1.2" strokeLinejoin="round" />
      })}
    </svg>
  )
}

export default function Logo({ tone = 'ink', size = 22 }: { tone?: 'ink' | 'white'; size?: number }) {
  return (
    <span className={`nh-logo nh-logo--${tone}`} style={{ fontSize: size }}>
      <LogoMark size={size * 0.92} />
      <span className="nh-logo__word">NextHire</span>
    </span>
  )
}

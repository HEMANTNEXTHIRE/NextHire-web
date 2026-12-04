# NextHire Web — Claude Code Guide

## Project Overview

NextHire is a Next.js 14 marketing and product site for NextHire Consulting, a career-services platform. It uses the App Router with static export (`output: 'export'`), TypeScript, and custom Webflow-derived CSS — **no Tailwind**.

---

## Design Thesis

### Color Palette (use these tokens, not arbitrary hex values)

| Role | Hex | Usage |
|---|---|---|
| Background / mint | `#edf5f1` | Hero sections, summary cards |
| Accent green | `#2e7d4f` | Borders, badges, accents |
| Dark green | `#166534` | High-emphasis badges |
| Teal / sage | `#5fa89e` | Interactive accents |
| Light sage border | `#c8dfd6` | Card and input borders |
| Mint | `#e4f0eb` | Subtle section fills |
| Dark text | `#1a3338` | Primary headings |
| Near-black | `#111827` | Body text |
| Mid grey | `#4b5563` | Secondary text |
| Muted grey | `#9ca3af` | Captions, labels |
| Bright green CTA | `#22c55e` | Primary action buttons |
| White | `#ffffff` | Card surfaces |

### Typography

Defined in `/src/constants/typography.ts`. Always use these scales — do not hardcode arbitrary font sizes.

| Name | Size | Use |
|---|---|---|
| `xs` | 11px | Badges, labels |
| `sm` | 13px | Secondary / meta text |
| `base` | 15px | Body copy |
| `md` | 18px | Lead paragraphs |
| `lg` | 24px | Card titles |
| `xl` | 40px | Page heroes |
| `xlClamp` | clamp | Responsive hero titles |

#### One typeface — Inter (this is the rule, not a preference)

The whole site is set in **Inter**, loaded from Google Fonts with the optical-size axis (`opsz`) so large text automatically uses Inter Display. There is no serif anywhere. Droid Serif was removed in December 2026.

**How it is enforced:**
1. `globals.css` ("Font foundation") sets `* { font-family: Inter !important }`.
2. `src/styles/system.css` (imported after `globals.css` in `layout.tsx`) sets every `h1`–`h3` to weight 600 with tight tracking (`-0.025em`), and makes spans inside headings inherit weight and tracking.
3. Page hero headlines use the `.nh-display` class (clamp 44–88px, weight 600, `-0.045em`). A second `<span>` inside a `.nh-display` heading turns accent green.

**What this means when making changes:**
- New headings and body text need no font CSS at all.
- Big headlines: tighter tracking as size grows (about `-0.04em` to `-0.05em` above 48px).
- Don't add `fontFamily` inline; don't bring a second typeface back.

#### Design system (`src/styles/system.css`)
- Tokens: `--nh-ink`, `--nh-black`, `--nh-grey`, `--nh-muted`, `--nh-line`, `--nh-mint`, `--nh-mint-2`, `--nh-green`, `--nh-sage`, `--nh-soft`.
- Buttons: `.nh-btn` + `--primary` (ink pill) / `--secondary` (white, hairline) / `--light` (on dark) and `--sm` / `--lg` / `--block`. Text link: `.nh-link`. Legacy `.button-primary` / `.button-secondary` are restyled to match; don't use them in new code.
- Logo: `src/components/brand/Logo.tsx` (`<Logo />`, `<LogoMark />`). Don't use the old `/Image/Nexthire*.svg` files, whose wordmark relied on a font the site never loads.
- Phone mockups of the app: `src/components/phone/` (`AppPhone`, `SwipeDeck`, `appTokens`, `demoData`). They copy the real app's tints, cyan match pill and tab bar.

- **Weights:** 400 normal · 500 medium · 600 semi-bold · 700 bold · 800 extra-bold

### Spacing & Shape

- Card border-radius: `10px` (inputs, cards) — `12px` (larger panels)
- Borders: `2px solid #c8dfd6` (sage) for form fields and cards
- Section padding: `80px 0` desktop, `48px 0` mobile (vertical only — horizontal padding lives on the inner container)

### Standard Content Container — the layout rule

Every section's outermost content wrapper **must** use the `.nh-container` CSS class (defined near the top of `globals.css`):

```css
.nh-container {
  max-width: 1320px;
  margin: 0 auto;
  padding-left: clamp(20px, 2.5vw, 30px);
  padding-right: clamp(20px, 2.5vw, 30px);
}
```

This makes every section's content left-edge align with the nav logo and right-edge align with the "Try for free" button. The nav bar itself uses `max-width: 1320px; padding: 30px` — `.nh-container` matches this exactly.

**How to apply it:**

```tsx
// Section shell — background spans full viewport
<section style={{ background: '#f7faf9', padding: '80px 0' }}>
  {/* Content container — width-capped and edge-aligned */}
  <div className="nh-container">
    {/* cards, grids, text… */}
  </div>
</section>
```

**Exceptions (do not use `.nh-container` for these):**
- Narrow hero text blocks (e.g., `max-width: 700px` centered headline + description) — these can be a narrower inner div *inside* an `.nh-container` wrapper
- Legal prose columns — use `LegalPageShell` which has its own width
- Full-bleed backgrounds — the `<section>` itself is always full-width; only the inner wrapper uses `.nh-container`

**What this means when adding a new section:**
- Put `padding: 'Xpx 0'` (vertical only) on the `<section>` element
- Wrap all content in `<div className="nh-container">`
- Never put `maxWidth` or horizontal padding on the `<section>` itself

---

## Architecture

### Routing

All pages live under `/src/app/`. Static export means no server-side rendering — every page must be statically renderable.

| Type | Pattern | Example |
|---|---|---|
| Marketing | `/src/app/<name>/page.tsx` | `/candidates/page.tsx` |
| Legal/policy | `/src/app/<name>/page.tsx` + entry in `legalData.ts` | `/privacy-policy/page.tsx` |
| Blog | `/src/app/blog/[slug]/page.tsx` | Dynamic with `generateStaticParams` |
| Org | `/src/app/organization/[slug]/page.tsx` | Dynamic with `generateStaticParams` |

### Legal Pages

All policy/legal pages share `LegalPageShell` (`/src/components/layout/LegalPageShell.tsx`). Content is managed in **`/src/lib/legalData.ts`** — add a new entry there, then create the page file. Do not write HTML prose directly in page components.

Current legal pages: `privacy-policy`, `terms-of-service`, `cancellation-policy`, `refund-policy`, `data-processing-agreement`, `marketing-disclosure`, `extension-privacy-policy`.

### Key Directories

```
src/
  app/                  — Next.js App Router pages
  components/
    layout/             — Header, Footer, LegalPageShell
    ui/                 — DualActionCTA, Notification, CalBookingButton
    sections/           — HeroSection, ProductShowcase, PricingPageClient, etc.
    forms/              — ContactForm, ExpertForm
  constants/
    typography.ts       — Font scale tokens
    footerLinks.ts      — Footer nav data
  lib/
    legalData.ts        — Legal page CMS (single source of truth)
    blogData.ts         — Blog post metadata and content
    forms.ts            — Google Apps Script submission helper
  store/                — Redux slices (nav, form, notification)
  styles/
    globals.css         — Global CSS, animations, legal prose styles
    style.css           — Button animations, layout tweaks
```

### State Management

Redux Toolkit is used for three slices only:
- `navSlice` — mobile menu open/close, active dropdown, scroll state
- `formSlice` — form submission loading/success/error
- `notificationSlice` — toast notifications queue

Do not add Redux for local component state — use `useState`/`useReducer`.

### CSS Approach

- **No Tailwind.** Styles are in `/src/styles/globals.css` and `/src/styles/style.css`.
- Webflow base CSS is in `/public/styles/e25-algotale.min.css` — loaded via `<link>` tag, never edit.
- Use BEM-style class names prefixed with `nh-` for new components.
- Animations: GSAP for complex sequences; CSS `@keyframes` for simple loops (marquee, float).
- Icon sprites at `/Image/sprite_file-v17.svg` (accessed via `background-position`).

---

## Development Rules

1. **No Tailwind** — add styles to `globals.css` or `style.css` using the `nh-` prefix.
2. **Legal content lives in `legalData.ts`** — never hardcode policy HTML in page files.
3. **Static export** — every dynamic route needs `generateStaticParams`. No `getServerSideProps`.
4. **Color tokens** — use the palette table above. Never introduce arbitrary hex values.
5. **Typography tokens** — use `typography.ts` constants, not raw `px` values in components.
6. **No new Redux slices** unless the state genuinely needs to be shared across distant components.
7. **Forms submit to Google Apps Script** — see `/src/lib/forms.ts` for the helper pattern.
8. **DualActionCTA** is the standard page-bottom CTA — reuse it, don't create one-off CTAs.
9. **`.nh-container` is the standard inner wrapper** — every section's content div must use it so all content edges align with the nav (see "Standard Content Container" above). Never set `maxWidth` or horizontal padding on a `<section>` element directly.

---

## External Integrations

| Service | Purpose | Config |
|---|---|---|
| Google Tag Manager | Analytics | Injected in `layout.tsx` via Next.js Script |
| Google Apps Script | Form submissions | URL in `/src/lib/forms.ts` |
| Cal.com (or similar) | Expert booking | `CalBookingButton` component |
| Swiper | Carousels/sliders | Imported in page-level client components |
| GSAP | Complex animations | Used in hero and product showcase sections |

---

## Contact & Copyright

NextHire Consulting — support@nexthireconsulting.com  
Web app: https://app.nexthireconsulting.com  
© 2026 NextHire Consulting. All rights reserved.

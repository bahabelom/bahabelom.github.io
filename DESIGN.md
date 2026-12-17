# Design system

**Brand direction: calm, precise, engineered, with a signature.** A deep-night canvas, confident type, and one brand gradient (teal → sky → indigo) used for emphasis: the headline, key numbers, the primary button, the brand mark and illustrations. Neutrals carry everything else. **Dark is the default theme**; light is a toggle away.

## Single source of truth

| Where | What |
| --- | --- |
| `src/app/globals.css` | **All tokens.** Raw values per theme (`:root` / `.dark`) and the Tailwind theme mapped onto them (`@theme`). Tailwind's default colors, font sizes, radii and shadows are reset with `initial`, so off-system classes like `text-blue-500`, `text-2xl` or `rounded-lg` **don't exist** and fail silently instead of slipping in. |
| `src/lib/tokens.ts` | A hex mirror, only for places CSS variables can't reach: `<meta name="theme-color">`, the manifest, and brand-mark geometry. Keep it in sync with `globals.css`. |
| `src/content/profile.ts` | All copy. The site and `/resume` (→ `resume.pdf`) both render from it. |

Components never contain hex values or arbitrary sizes. They use token utilities: `bg-paper`, `text-ink`, `text-slate`, `border-border`, `text-step-2`, `rounded-card`, `shadow-card`, `max-w-content`.

## Color

| Token | Dark (default) | Light | Use |
| --- | --- | --- | --- |
| `ink` | `#EEF2F8` | `#0F172A` | Primary text, headings |
| `slate` | `#9AA6BA` | `#475569` | Secondary text |
| `paper` | `#070B14` | `#F7F8FB` | Page background |
| `surface` | `#0D1424` | `#FFFFFF` | Cards |
| `subtle` | `#131C30` | `#EEF1F6` | Tag fill, hover wash |
| `border` | `#1C2740` | `#E2E8F0` | Hairlines, card borders |
| `border-strong` | `#2A3755` | `#CBD5E1` | Secondary button border, inactive nodes |
| `accent` | `#2DD4BF` | `#0F766E` | Teal: gradient start, links, primary actions |
| `accent-2` | `#38BDF8` | `#0369A1` | Sky: gradient middle |
| `accent-3` | `#818CF8` | `#4F46E5` | Indigo: gradient end |
| `accent-ink` | `#2DD4BF` | `#0F766E` | Eyebrow labels, links |
| `accent-soft` | `#0B2A2E` | `#E0F2F1` | Tinted wash (accent tags, timeline halo) |
| `on-accent` | `#070B14` | `#FFFFFF` | Text on the gradient/teal |
| `glow-1`, `glow-2` | teal / indigo at 16–18% | teal / indigo at 14–18% | Hero and contact blooms, card glow |
| `warm` | `#FBBF24` | `#F59E0B` | The "currently at Lesan AI" and LIVE dots. Nowhere else. |

**The brand gradient** (`text-gradient`, `bg-gradient-brand`) is `accent → accent-2 → accent-3` at 100°. In light mode, all three stops are deep enough to carry white text and to read as text on white.

**Accent budget:** gradient on the headline, the four stat numbers, the primary button, the logo, the illustrations and hover borders. Body text, cards and section chrome stay neutral.

### Measured contrast (WCAG 2.x)

| Pair | Ratio | Requirement |
| --- | --- | --- |
| ink / paper (dark) | 17.52 | 4.5 ✓ |
| slate / paper (dark) | 8.00 | 4.5 ✓ |
| slate / surface (dark) | 7.47 | 4.5 ✓ |
| slate / subtle (tags, dark) | 6.90 | 4.5 ✓ |
| teal / paper (dark) | 10.57 | 4.5 ✓ |
| sky / paper (dark) | 9.19 | 4.5 ✓ |
| indigo / paper (dark) | 6.60 | 4.5 ✓ |
| on-accent / teal (dark button) | 10.57 | 4.5 ✓ |
| on-accent / indigo (dark button, weakest stop) | 6.60 | 4.5 ✓ |
| ink / paper (light) | 16.81 | 4.5 ✓ |
| slate / paper (light) | 7.14 | 4.5 ✓ |
| white / teal `#0F766E` (light button) | 5.47 | 4.5 ✓ |
| white / sky `#0369A1` | 5.93 | 4.5 ✓ |
| indigo `#4F46E5` / paper (light) | 5.92 | 4.5 ✓ |

Lighthouse accessibility scores 100.

## Typography

| Role | Font | Why |
| --- | --- | --- |
| Headings | **Space Grotesk** (500/600) | Its geometric, slightly technical shapes carry the "engineered" brief. Inter Tight sits too close to the Inter body text to give real contrast between headings and body. |
| Body | **Inter** | Built for screens, neutral, excellent at small sizes. |
| Code, labels, tags | **JetBrains Mono** | Section eyebrows, dates and tech tags. Mono marks things as data. |
| Ge'ez script | **Noto Sans Ethiopic** | Amharic and Tigrinya captions in the hero. Not preloaded. |

All fonts are self-hosted through `next/font` (no requests to Google at runtime, and no layout shift).

**Scale:** major third (×1.25), base 16px. Eight steps:

| Token | Size | Use |
| --- | --- | --- |
| `text-step--1` | 12.8px | Labels, tags, meta |
| `text-step-0` | 16px / 1.6 | Body |
| `text-step-1` | 20px | Lead paragraphs, value line |
| `text-step-2` | 25px | Card and role titles |
| `text-step-3` | 31px | Section headings, stats |
| `text-step-4` | 39px | Hero (mobile), contact heading |
| `text-step-5` | 49px | Hero (tablet) |
| `text-step-6` | 61px | Hero name (wide screens) |

Paragraph width is capped at `max-w-prose` (42rem ≈ 70 characters). A separate `text-print-*` scale in points exists **only** for the A4 resume.

## Spacing and layout

- **Spacing:** Tailwind's 4px unit, used on the 8px rhythm (`2, 4, 6, 8, 10, 12, 14, 16, 20, 28`).
- **Content width:** `max-w-content` = 1120px, with 20px gutters (32px from `sm`).
- **Sections:** `Section` gives every section the same 80px / 112px vertical padding and a hairline top border.
- **Radius:** one value, `rounded-card` = 12px (plus `rounded-full` for pills).
- **Shadows:** `shadow-card` (soft depth for every card) and `shadow-glow` (a hairline ring plus a teal bloom, for the hero showcase, primary button and contact panel).

## Components (`src/components`)

`Button` (gradient primary / secondary / ghost; md / sm) · `CaptionDemo` (hero live-caption showcase) · `Section`, `SectionHeading`, `Container` · `Card` · `Tag`, `TagList`, `StatusBadge` · `TimelineItem` · `ProjectCard` + `ProjectVisual` (token-colored SVG illustrations, no stock photos) · `Navbar` (active-section highlight, accessible mobile menu, Escape to close) · `Footer` · `ThemeToggle` · `LogoMark` · `Icons` · `RevealObserver`.

## Brand mark

A five-bar speech waveform on the brand gradient: a nod to the speech and language work, with no font dependency, so it renders the same everywhere. Generated by `npm run icons` into the favicon, SVG icon, Apple touch icon and manifest icons.

## Motion

- Sections fade and slide up 12px over 300ms when they enter the viewport. Cards lift 2px and their border lights up with the gradient on hover.
- The hero waveform pulses continuously (a 1.4s loop, transform only, so it stays on the compositor). It is the one looping animation, and it is the product being shown.
- Everything stops under `prefers-reduced-motion: reduce`. Content is visible without JavaScript.
- No bouncing, particles or typing effects.

## Theme

Dark by default, server-rendered with `class="dark"`, so it works without JavaScript. The toggle saves a light preference in `localStorage`, and an inline script in `<head>` applies it before first paint (no flash). The printable `/resume` page is always light.

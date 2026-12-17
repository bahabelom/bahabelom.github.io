# Design system

**Brand direction: calm, precise, engineered.** Confident whitespace, strong type, neutrals doing most of the work, and one teal accent used sparingly (links, primary actions, small highlights).

## Single source of truth

| Where | What |
| --- | --- |
| `src/app/globals.css` | **All tokens.** Raw values per theme (`:root` / `.dark`) and the Tailwind theme mapped onto them (`@theme`). Tailwind's default colors, font sizes, radii and shadows are reset with `initial`, so off-system classes like `text-blue-500`, `text-2xl` or `rounded-lg` **don't exist** and fail silently instead of slipping in. |
| `src/lib/tokens.ts` | A hex mirror, only for places CSS variables can't reach: `<meta name="theme-color">`, the manifest, and brand-mark geometry. Keep it in sync with `globals.css`. |
| `src/content/profile.ts` | All copy. The site and `/resume` (→ `resume.pdf`) both render from it. |

Components never contain hex values or arbitrary sizes. They use token utilities: `bg-paper`, `text-ink`, `text-slate`, `border-border`, `text-step-2`, `rounded-card`, `shadow-card`, `max-w-content`.

## Color

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `ink` | `#0B1220` | `#E6E9EF` | Primary text, headings |
| `slate` | `#475569` | `#94A3B8` | Secondary text |
| `paper` | `#F8F7F4` | `#0B1220` | Page background |
| `surface` | `#FFFFFF` | `#111A2C` | Cards |
| `subtle` | `#F1F0EC` | `#16213A` | Tag fill, hover wash |
| `border` | `#E5E7EB` | `#1E293B` | Hairlines, card borders |
| `border-strong` | `#CBD5E1` | `#334155` | Secondary button border, inactive timeline nodes |
| `accent` | `#0EA5A4` | `#2DD4BF` | Brand teal. **Decoration only in light mode** (dots, bars, illustrations) |
| `accent-ink` | `#0B7A79` | `#2DD4BF` | Text links, eyebrow labels, primary button background |
| `accent-hover` | `#096564` | `#5EEAD4` | Hover on `accent-ink` |
| `accent-soft` | `#E3F4F3` | `#0F2A33` | Tinted wash (accent tags, text selection) |
| `on-accent` | `#FFFFFF` | `#0B1220` | Text on `accent-ink` |
| `warm` | `#F59E0B` | `#FBBF24` | The single "currently at Lesan AI" status dot. Nowhere else. |

**Why two teals?** The brief's `#0EA5A4` only reaches **3.0:1** on white, which fails WCAG AA for normal text. It stays as the brand color for non-text decoration. Text and buttons use the deeper `#0B7A79` (5.2:1), which reads as the same hue.

**Accent budget:** about 10% of any screen at most. Neutrals carry the layout; teal marks what you can click or what matters.

### Measured contrast (WCAG 2.x)

| Pair | Ratio | Requirement |
| --- | --- | --- |
| ink / paper (light) | 17.48 | 4.5 ✓ |
| slate / paper (light) | 7.07 | 4.5 ✓ |
| slate / subtle (tags, light) | 6.65 | 4.5 ✓ |
| accent-ink / paper (links, light) | 4.81 | 4.5 ✓ |
| accent-ink / accent-soft (accent tag, light) | 4.54 | 4.5 ✓ |
| white / accent-ink (primary button) | 5.15 | 4.5 ✓ |
| white / accent-hover | 6.87 | 4.5 ✓ |
| ink / paper (dark) | 15.39 | 4.5 ✓ |
| slate / paper (dark) | 7.30 | 4.5 ✓ |
| slate / subtle (tags, dark) | 6.24 | 4.5 ✓ |
| accent / paper (dark) | 10.06 | 4.5 ✓ |
| on-accent / accent (dark button) | 10.06 | 4.5 ✓ |

Lighthouse accessibility scores 100 in both themes.

## Typography

| Role | Font | Why |
| --- | --- | --- |
| Headings | **Space Grotesk** (500/600) | Its geometric, slightly technical shapes carry the "engineered" brief. Inter Tight sits too close to the Inter body text to give real contrast between headings and body. |
| Body | **Inter** | Built for screens, neutral, excellent at small sizes. |
| Code, labels, tags | **JetBrains Mono** | Section eyebrows, dates and tech tags. Mono marks things as data. |

All three are self-hosted through `next/font` (no requests to Google at runtime, and no layout shift).

**Scale:** major third (×1.25), base 16px. Seven steps only:

| Token | Size | Use |
| --- | --- | --- |
| `text-step--1` | 12.8px | Labels, tags, meta |
| `text-step-0` | 16px / 1.6 | Body |
| `text-step-1` | 20px | Lead paragraphs, value line |
| `text-step-2` | 25px | Card and role titles |
| `text-step-3` | 31px | Section headings, stats |
| `text-step-4` | 39px | Hero (mobile), contact heading |
| `text-step-5` | 49px | Hero (desktop) |

Paragraph width is capped at `max-w-prose` (42rem ≈ 70 characters). A separate `text-print-*` scale in points exists **only** for the A4 resume.

## Spacing and layout

- **Spacing:** Tailwind's 4px unit, used on the 8px rhythm (`2, 4, 6, 8, 10, 12, 14, 16, 20, 28`).
- **Content width:** `max-w-content` = 1120px, with 20px gutters (32px from `sm`).
- **Sections:** `Section` gives every section the same 80px / 112px vertical padding and a hairline top border.
- **Radius:** one value, `rounded-card` = 12px (plus `rounded-full` for pills).
- **Shadow:** one value, `shadow-card`: a soft two-layer shadow, barely visible.

## Components (`src/components`)

`Button` (primary / secondary / ghost; md / sm) · `Section`, `SectionHeading`, `Container` · `Card` · `Tag`, `TagList`, `StatusBadge` · `TimelineItem` · `ProjectCard` + `ProjectVisual` (token-colored SVG illustrations, no stock photos) · `Navbar` (active-section highlight, accessible mobile menu, Escape to close) · `Footer` · `ThemeToggle` · `LogoMark` · `Icons` · `RevealObserver`.

## Brand mark

A five-bar speech waveform in a rounded square: a nod to the speech and language work, with no font dependency, so it renders the same everywhere. Generated by `npm run icons` into the favicon, SVG icon, Apple touch icon and manifest icons.

## Motion

- Sections fade and slide up 12px over 300ms when they enter the viewport. Hovers take 200ms.
- Content is visible without JavaScript. The hidden start state only applies when JS runs **and** `prefers-reduced-motion` is not `reduce`.
- No bouncing, particles, typing effects or looping animation.

## Theme

Light by default, following the system preference. The toggle saves the choice in `localStorage`. An inline script in `<head>` applies the theme before first paint, so there's no flash.

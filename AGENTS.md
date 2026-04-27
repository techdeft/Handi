# AGENTS.md

This document describes the project architecture and conventions for AI agents working on this codebase.

## Project Overview

A single-page marketing/landing site for **Handl**, a Lagos-based home services brand. The entire site is rendered from `src/routes/index.tsx` as one long-scrolling page. There is no backend, database, or authentication — it is a pure static frontend.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS |
| Fonts | Syne (display), Plus Jakarta Sans (body) via Google Fonts |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
src/
  routes/
    __root.tsx     # Root layout, HTML shell, SEO meta, Google Fonts preconnect
    index.tsx      # Entire landing page — all sections as co-located components
  styles.css       # CSS custom properties (brand tokens), animations, utility classes
public/
  favicon.ico
netlify.toml       # Build command (vite build), publish dir (dist/client), dev port
package.json
tsconfig.json      # ES2022 target, strict, @/* alias for src/*
vite.config.ts     # TanStack Start + Netlify + Tailwind plugins
```

## Brand Tokens (CSS Variables in `src/styles.css`)

| Variable | Value | Use |
|---|---|---|
| `--navy` | `#0B1F3A` | Primary dark background, headings |
| `--navy-light` | `#132d52` | Gradient variant of navy |
| `--orange` | `#FF6A00` | CTAs, accents, highlights |
| `--orange-dark` | `#e05e00` | Hover state for orange |
| `--bg` | `#F7F9FC` | Light section backgrounds |
| `--text-muted` | `#6b7a8d` | Secondary text |
| `--border` | `#e2e8f0` | Card borders |

## Component Architecture

All components are co-located in `src/routes/index.tsx`. The page exports one default component `HandlHome` that renders all sections in order.

### Key Shared Components

- **`BookNowBtn`** — primary CTA, always links to `WA_LINK = 'https://wa.me/2347033689434'`; accepts `size` prop (`'default' | 'lg' | 'sm'`)
- **`HandlLogo`** — inline SVG "H" mark in orange; used in `Navbar` and `Footer`
- **`WhatsAppFloat`** — fixed bottom-right WhatsApp button (always visible)
- **`MobileStickyBar`** — mobile-only bottom bar with phone number + BOOK NOW

### Page Sections (in order)

1. `Navbar` — sticky, transparent → frosted navy on scroll
2. `HeroSection` — full-viewport hero with stats row
3. `HowItWorks` — 3-step process cards
4. `ServicesSection` — 5 service cards (plumbing, electrical, AC, cleaning, handyman)
5. Why Handl grid — inline in `HandlHome`, 2-column layout
6. `PricingSection` — Standard (₦5,000) + Urgent tiers
7. `FeaturedArtisans` — 4 artisan cards with Call + WhatsApp buttons
8. `ChatSection` — animated WhatsApp conversation demo (auto-plays on mount)
9. `Testimonials` — 4 Nigerian-context reviews
10. `FinalCTA` — full-width dark conversion section
11. `Footer` — social icons (Instagram/Facebook/Twitter X), contact, nav links

## Conventions

### Styling Approach

- CSS custom properties for brand tokens (can't be Tailwind utilities at runtime)
- Inline styles are used where CSS variables or dynamic values are needed
- Tailwind utility classes are used for structural/spacing utilities
- Hover effects use `onMouseEnter`/`onMouseLeave` inline handlers for variable-based colors
- CSS class names defined in `styles.css`: `.btn-book`, `.card`, `.navbar`, `.section-label`, `.trust-badge`, etc.

### Routing

- No TanStack Router `<Link>` components used — internal anchors use `href="#section-id"` for smooth scroll
- The `products/` folder and `data/products.ts` are scaffold leftovers and can be deleted

### TypeScript

- Strict mode enabled
- Import paths use `@/` alias for `src/*`
- All icons are inline SVG React components (no external icon library)

## Non-obvious Decisions

- **All CTAs → WhatsApp**: Every BOOK NOW button links to `WA_LINK`. Do not add internal routing.
- **Chat animation**: `ChatSection` uses `useState` + `useEffect` with `setTimeout` chains to simulate a typing conversation. It auto-plays on mount with no user interaction needed.
- **Social icons**: Instagram, Facebook, and Twitter/X icons are hand-written SVG components from official brand paths — no icon font or library.
- **Service icons**: Custom inline SVG per service type rendered by `ServiceIcon` component.
- **Mobile sticky bar hidden on desktop**: `.mobile-sticky-bar` has `display: none` by default, shown via media query `max-width: 768px`.
- **WhatsApp float z-index**: Set to `99`; mobile sticky bar is `100` so bar appears on top.

## Development Commands

```bash
npm run dev      # Start dev server (port 3000)
netlify dev      # Start with Netlify emulation (port 8888, recommended)
npm run build    # Production build → dist/client
```

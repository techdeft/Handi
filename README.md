# Handl — Home Repairs. Handled.

A modern, high-conversion landing page for **Handl**, a Nigerian home services brand connecting users to verified artisans (plumbers, electricians, AC technicians, cleaners, and handymen) in Lagos. All CTAs route to WhatsApp booking.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS |
| Fonts | Syne (display), Plus Jakarta Sans (body) via Google Fonts |
| Language | TypeScript (strict) |
| Deployment | Netlify |

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3000` (or port 8888 via Netlify CLI).

### With Netlify CLI (recommended)

```bash
netlify dev
```

## Project Structure

```
src/
  routes/
    __root.tsx     # Root layout, HTML shell, SEO meta
    index.tsx      # Full landing page (all sections)
  styles.css       # Global CSS variables, animations, utility classes
```

## Key Features

- Full one-page landing site with 10 sections
- All CTAs link to `https://wa.me/2347033689434`
- Sticky mobile bottom bar with BOOK NOW button
- Floating WhatsApp button (bottom-right)
- Animated chat simulation demo
- Responsive grid layout — mobile-first
- Scroll-aware navbar (transparent → frosted glass)

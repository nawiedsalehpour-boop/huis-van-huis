# Huis van Cijfers — Corporate Website

Single-page bilingual corporate website (**Dutch default / English secondary**) for **Huis van Cijfers**, an accounting and tax services practice founded by **Shaghayegh Safari** in the Netherlands.

- **Brand:** HUIS VAN CIJFERS
- **Descriptor:** Administratie kantoor
- **Founder:** Shaghayegh Safari
- **Tagline:** Your Numbers. Our Care.
- **Domain:** https://huisvancijfers.nl
- **Design System:** Calm, contemporary editorial Sage Green palette (`#253B32`, `#526B57`, `#91A58E`, `#C5D0C0`, `#EAEDE5`, `#FFFFFF`, `#1D2227`) with `Cormorant Garamond` and `Manrope`

## Quick Start

```bash
npm install
npm run dev
```

The development server runs on `http://localhost:3000` and mounts both the Vite frontend and the `POST /api/contact` Express endpoint.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Starts Express + Vite middleware development server on port 3000 |
| `npm run build` | Builds the static production frontend bundle into `dist/` |
| `npm run preview` | Previews the static `dist/` frontend build |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`) |

## Pages & Routes

The site uses clean History API URLs (zero extra router dependencies) with a shared transparent-to-solid fixed Header and shared Footer across every route:

| Route | Page | Purpose |
| --- | --- | --- |
| `/` | Home | Full-screen split hero and concise previews leading to inner pages |
| `/about` | About | Full founder profile and story of Shaghayegh Safari |
| `/services` | Services | All 6 advisory services beyond bookkeeping |
| `/packages` | Packages | Full **Basis**, **Compleet**, and **Premium** scope plus comparison overview |
| `/contact` | Contact | Verified contact details and real `POST /api/contact` inquiry form |

## Static Build & Deployment

Running `npm run build` generates a complete static production bundle in `dist/`, including all editorial images under `dist/src/assets/images/` (copied automatically by the Vite build config).

SPA rewrite fallbacks are included so direct loads and browser refreshes on inner routes (`/about`, `/services`, `/packages`, `/contact`) return `index.html` instead of `404`:

- **Netlify / Cloudflare Pages:** `public/_redirects` (`/* /index.html 200`, copied into `dist/`)
- **Vercel:** `vercel.json` (rewrites non-`/api/*` paths to `/index.html`)
- **Node / Express (`server.ts`):** serves `dist/index.html` for all unmatched GET routes

## Contact Form Email Setup (Resend)

Online email delivery is handled server-side through **Resend** (`POST /api/contact`) so API keys are never exposed in client code. Copy `.env.example` to `.env` and configure:

```env
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
ALLOWED_ORIGINS=
```

- On static-only hosts without a backend route, or whenever those variables are not configured, the contact form returns an honest notice (`503 EMAIL_NOT_CONFIGURED`) and directs visitors to contact `info@huisvancijfers.nl` directly. It never simulates a sent message.

## Visual Assets & Licensing

All photography is stored cleanly under `src/assets/images/` in **optimized WebP format** organized into `heroes/` and `sections/` (copied automatically into `dist/src/assets/images/` during `npm run build`), plus the original founder portrait at `/assets/aistudio/image_1252913f.png`:

- `heroes/home-desktop.webp` (`1376×768`, 58 KB) & `heroes/home-mobile.webp` (`896×1200`, 78 KB) — Home page hero (preloaded per breakpoint in `index.html`).
- `heroes/about-desktop.webp` (`1376×768`, 130 KB) & `heroes/about-mobile.webp` (`896×1200`, 64 KB) — About page hero (`Administratie Kantoor` plaque).
- `heroes/services-desktop.webp` (`1376×768`, 124 KB) & `heroes/services-mobile.webp` (`896×1200`, 100 KB) — Services page hero.
- `heroes/packages-desktop.webp` (`1376×768`, 37 KB) & `heroes/packages-mobile.webp` (`896×1200`, 50 KB) — Packages page hero (three binders representing Basis, Compleet, Premium).
- `heroes/contact-desktop.webp` (`1376×768`, 57 KB) & `heroes/contact-mobile.webp` (`896×1200`, 64 KB) — Contact page hero.
- `sections/about-sage-studio.webp` (`4:3`, 46 KB) — Advisory room studio visual for the Home page About preview.
- `sections/promise-sage-stilllife.webp` (`16:9`, 71 KB) — Minimalist linen ledger still-life for the Promise band.
- `/assets/aistudio/image_1252913f.png` (`3:2`) — Founder portrait on the About page (`src/sections/AboutSection.tsx`).

Inner routes (`/about`, `/services`, `/packages`, `/contact`) are code-split via `React.lazy` and prefetched — together with their breakpoint-specific hero images — on link hover/focus/touch and during browser idle time.

A complete interactive client handover guide is available at [`public/guide.html`](./public/guide.html) (and [`docs/CLIENT_HANDOVER_GUIDE.html`](./docs/CLIENT_HANDOVER_GUIDE.html)) — open `/guide.html` directly in your browser.

## Items to Confirm Before Launch

- Verify the phone number (`+31 6 45968633`), location (`Tilburg, Netherlands`), LinkedIn profile (`https://www.linkedin.com/in/safariv2`), and email (`info@huisvancijfers.nl`) in `src/config/site.ts`.
- Optionally add a distinct Contact Mobile hero image (currently reuses the walnut desk plaque image) and replace the placeholder business card image visible inside `heroes/contact-desktop.webp` if desired.
- Optionally add any official street address, KvK number, or BTW number in `src/config/site.ts`.
- Configure Resend domain DNS records (SPF/DKIM) and server-side environment variables if enabling live form delivery.

## Documentation

Full architecture, API specifications, Resend setup, security safeguards, and deployment instructions are documented in [`TECHNICAL_DOCUMENTATION.md`](./TECHNICAL_DOCUMENTATION.md).

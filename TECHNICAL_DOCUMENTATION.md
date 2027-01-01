# Huis van Cijfers — Technical Documentation

## 1. Project Overview

Single-page bilingual corporate website built for **Huis van Cijfers** (`https://huisvancijfers.nl`), owned by **Shaghayegh Safari**, serving ZZP'ers, freelancers, entrepreneurs, and startups in the Netherlands.

- **Default language:** Dutch (`nl`)
- **Secondary language:** English (`en`)
- **CMS:** None (file-based structured configuration)
- **Visual identity:** Organic Modern Minimalism with Japandi influences

### Official Brand Color System

| Name | HEX | Usage |
| --- | --- | --- |
| Chalk White | `#E2E1E4` | Primary page canvas, hero, services, button text |
| Warm Sand | `#C8BEB5` | Reviews section soft wash, dark-mode mark accent |
| Muted Taupe | `#B1A69E` | Subtle line accents, emblem bar |
| Light Stone Gray | `#ACA9A4` | Hairline dividers and borders |
| Medium Charcoal | `#737476` | Secondary / muted labels |
| Deep Matte Black | `#141414` | Primary typography, primary buttons, footer surface |
| Soft Linen (alt) | `#F2F0ED` | Alternating section canvas, service panels, modal |

---

## 2. Technology Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** `lucide-react`
- **Motion:** `motion` (`motion/react`) with global `<MotionConfig reducedMotion="user">`
- **Fonts:** `Cormorant Garamond` (editorial display serif), `Manrope` (clean body sans-serif)
- **Backend / API:** Express (`server.ts`) + shared processor (`server/contactService.ts`) + serverless adapter (`api/contact.ts`)
- **Email Provider:** Resend REST API (`https://api.resend.com/emails`)

---

## 3. Folder Structure

```text
/
├── api/
│   └── contact.ts              # Serverless adapter for POST /api/contact
├── public/
│   ├── assets/                 # Client-supplied assets (founder portrait, logos)
│   ├── favicon.svg             # Geometric Huis van Cijfers favicon
│   ├── robots.txt              # Search engine crawl rules
│   └── sitemap.xml             # Sitemap with NL/EN hreflang annotations
├── server/
│   └── contactService.ts       # Shared validation, rate limiting, sanitization, Resend delivery
├── server.ts                   # Express server (Vite middleware in dev, dist/ in prod)
├── src/
│   ├── assets/images/          # Generated/replaceable editorial photography
│   ├── components/
│   │   ├── BrandMark.tsx       # Vector emblem matching the official logo
│   │   ├── EditorialImage.tsx  # Resilient image wrapper with fallback
│   │   └── PrivacyModal.tsx    # Accessible privacy notice dialog
│   ├── config/
│   │   ├── partners.ts         # Optional partner logos & visibility toggle
│   │   ├── reviews.ts          # Verified client reviews array (initially empty)
│   │   ├── services.ts         # Four authoritative bilingual service categories
│   │   └── site.ts             # Brand info, contact details, asset paths
│   ├── layouts/
│   │   ├── Footer.tsx          # Dark matte footer with official dark logo
│   │   └── Header.tsx          # Sticky navigation with NL/EN switcher & mobile menu
│   ├── sections/
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── PartnersSection.tsx
│   │   ├── ReviewsSection.tsx
│   │   └── ServicesSection.tsx
│   ├── services/
│   │   └── contactApi.ts       # Browser fetch client for POST /api/contact
│   ├── translations/
│   │   ├── en.ts
│   │   ├── index.ts
│   │   └── nl.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── index.css               # Design tokens & base typography styles
│   └── main.tsx
├── .env.example
├── index.html                  # SEO, Open Graph, Twitter cards, JSON-LD
├── package.json
├── README.md
└── TECHNICAL_DOCUMENTATION.md
```

---

## 4. Installation

Prerequisites: Node.js 20+ (22+ recommended) and npm.

```bash
npm install
```

---

## 5. Local Development

```bash
cp .env.example .env
npm run dev
```

Starts the Express server on `http://localhost:3000` with Vite middleware serving the frontend and `POST /api/contact` available on the same origin.

To test without Resend credentials, submitting the form returns HTTP `503` (`EMAIL_NOT_CONFIGURED`) and displays a discreet notice directing visitors to `info@huisvancijfers.nl`.

---

## 6. Production Build

```bash
npm run lint
npm run build
```

This creates the static production bundle in `dist/`, including:
- `dist/index.html`
- `dist/assets/*`
- `dist/favicon.svg`, `dist/robots.txt`, `dist/sitemap.xml`
- `dist/src/assets/images/*` (copied automatically by the Vite plugin in `vite.config.ts`)
- `dist/assets/aistudio/*`

---

## 7. Static Hosting Requirements

A purely static host (e.g., basic S3 bucket or static-only FTP hosting) can serve `dist/` cleanly for browsing, navigation, and bilingual switching.

**Important:** A static frontend alone **cannot** securely hold private API keys or send emails through Resend. To enable the contact form in production, deploy either:
1. A full-stack Node.js host running `server.ts` alongside `dist/`, **or**
2. A platform supporting static hosting + serverless functions (e.g., Vercel or Netlify), using `api/contact.ts` for `POST /api/contact`.

---

## 8. Backend / API Architecture

Both runtime targets share a single core module (`server/contactService.ts`):

- **Node.js / Express (`server.ts`):** Handles `POST /api/contact`, returns `405` on other HTTP methods, applies security headers (`X-Content-Type-Options`, `Referrer-Policy`), and enforces a `32kb` JSON body limit.
- **Serverless (`api/contact.ts`):** Standard `(req, res)` handler supporting `OPTIONS` preflight (only for origins listed in `ALLOWED_ORIGINS`) and `POST`.

### Processing Pipeline

1. Verify request body is a plain JSON object.
2. Check honeypot field (`website`); reject non-empty values as spam.
3. Enforce per-IP sliding-window rate limit (5 requests per 10 minutes).
4. Strip header control characters (`\r`, `\n`, `\0`) and enforce field length caps.
5. Validate required fields, email format, and optional date (`YYYY-MM-DD`).
6. Confirm `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` are configured; otherwise return `503 EMAIL_NOT_CONFIGURED`.
7. HTML-escape all user input and send formatted HTML + plain-text email via Resend REST API (`reply_to` set to visitor's email).

---

## 9. API Endpoint Documentation

### `POST /api/contact`

**Request headers:**
```http
Content-Type: application/json
Accept: application/json
```

**Request body:**
```json
{
  "fullName": "Jan de Vries",
  "email": "jan@voorbeeld.nl",
  "phone": "+31 6 12345678",
  "subject": "BTW-aangifte of inkomstenbelasting",
  "preferredDate": "2026-05-14",
  "message": "Ik zoek ondersteuning bij mijn kwartaalaangifte BTW.",
  "language": "nl",
  "website": ""
}
```

---

## 10. Request & Response Examples

**200 OK — Email Sent**
```json
{
  "ok": true,
  "code": "SENT",
  "message": "Uw bericht is succesvol verzonden."
}
```

**400 Bad Request — Validation Error**
```json
{
  "ok": false,
  "code": "VALIDATION_ERROR",
  "message": "Controleer de gemarkeerde velden.",
  "fieldErrors": {
    "email": "Vul een geldig e-mailadres in."
  }
}
```

**429 Too Many Requests — Rate Limited**
```json
{
  "ok": false,
  "code": "RATE_LIMITED",
  "message": "Too many requests. Please try again later."
}
```

**503 Service Unavailable — Missing Credentials**
```json
{
  "ok": false,
  "code": "EMAIL_NOT_CONFIGURED",
  "message": "De e-mailservice is nog niet geconfigureerd op deze server."
}
```

---

## 11. Resend Configuration

Official documentation: https://resend.com/docs

1. Create a Resend account at https://resend.com.
2. Add and verify your sending domain (`huisvancijfers.nl`).
3. Create an API key with **Sending access** scoped to `huisvancijfers.nl`.
4. Set the three environment variables on your hosting provider (server-side only):
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL` (e.g. `info@huisvancijfers.nl`)
   - `CONTACT_FROM_EMAIL` (e.g. `website@huisvancijfers.nl`)
5. Redeploy and send a test inquiry via the live contact form.

---

## 12. Environment Variables

| Variable | Scope | Required for Form | Description |
| --- | --- | --- | --- |
| `RESEND_API_KEY` | Server only | Yes | Secret API key from Resend |
| `CONTACT_TO_EMAIL` | Server only | Yes | Destination inbox for inquiries |
| `CONTACT_FROM_EMAIL` | Server only | Yes | Verified sender address in Resend |
| `ALLOWED_ORIGINS` | Server only | Optional | Comma-separated origins for cross-origin serverless calls |
| `PORT` | Server only | Optional | Port for Express server (default `3000`) |

Never prefix private variables with `VITE_` and never commit `.env` files to version control.

---

## 13. Domain and DNS Configuration

To point `huisvancijfers.nl` at your host and authenticate Resend email delivery:

1. **Web Hosting DNS:** Configure the `A` / `CNAME` records provided by your hosting platform for `huisvancijfers.nl` and `www.huisvancijfers.nl`.
2. **Resend Email Authentication:** Add the DKIM, SPF (`TXT`/`MX`), and optional DMARC records shown inside the Resend dashboard for `huisvancijfers.nl`.
3. Wait for DNS propagation and verify status inside Resend before enabling production traffic.

---

## 14. Language Management

- Dictionaries live in `src/translations/nl.ts` and `src/translations/en.ts`.
- Dutch (`nl`) is the default language; the visitor's choice persists in `localStorage` under `huis_van_cijfers_lang`.
- Switching languages dynamically updates `<html lang="...">`, `<title>`, `<meta name="description">`, Open Graph, and Twitter card tags.
- All Dutch copy uses Netherlands accounting terminology (`Boekhouding`, `Financiële administratie`, `BTW-aangifte`, `Inkomstenbelasting`, `Jaarafsluiting`, `Balans`, `Winst- en verliesrekening`).

---

## 15. Replacing Images and Logo

All image paths are centralized in `src/config/site.ts`:

```ts
assets: {
  heroWorkspace: '/src/assets/images/hero_workspace_1798305248374.jpg',
  aboutStudio: '/src/assets/images/about_studio_1798305248884.jpg',
  stationeryStillLife: '/src/assets/images/stationery_stilllife_1798305246452.jpg',
  logoLightBg: '/assets/founder-portrait.png',
  logoDarkBg: '/assets/founder-portrait.png',
}
```

- Place new photos inside `src/assets/images/` and update the path in `src/config/site.ts`.
- The vector header mark is defined in `src/components/BrandMark.tsx`, and the favicon is `public/favicon.svg`.

---

## 16. Editing Service Content

Open `src/config/services.ts`. Each entry contains `number`, `icon`, `title`, `summary`, and `items` for both `nl` and `en`. Updating this file automatically refreshes the Services grid.

---

## 17. Updating Contact Information, Reviews & Partners

- **Contact & Legal Info:** Edit `src/config/site.ts` (`email`, `phone`, `city`, `streetAddress`, `kvkNumber`, `btwNumber`). Also keep the JSON-LD block in `index.html` synchronized with any contact updates.
- **Reviews:** Add verified entries to `REVIEWS` in `src/config/reviews.ts`. While empty, the page displays an honest neutral state with no fabricated testimonials.
- **Partners:** Add approved partner objects to `PARTNERS` in `src/config/partners.ts` and switch `SHOW_PARTNERS_SECTION` to `true`.

---

## 18. Troubleshooting

| Issue | Likely Cause | Resolution |
| --- | --- | --- |
| Form displays "Online form delivery is not yet active" | Missing Resend env vars or static-only host | Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` on server/serverless environment |
| Resend returns `403` or `422` | Unverified sender domain | Verify `CONTACT_FROM_EMAIL` domain DNS records in Resend |
| Form returns `429` | Per-IP rate limit hit (5 req / 10 min) | Wait 10 minutes or adjust constants in `server/contactService.ts` |
| Images missing in static build | Asset URL mismatch | Confirm files live in `src/assets/images/` or `public/` and check `vite.config.ts` |

---

## 19. Security Notes

- **Secret isolation:** All Resend credentials live strictly in server-side `process.env`.
- **XSS / HTML injection protection:** All user-supplied values are HTML-escaped before being interpolated into email templates; the frontend renders text via React bindings without `dangerouslySetInnerHTML`.
- **Header injection protection:** CR/LF/NUL control characters are stripped from `fullName`, `email`, `phone`, and `subject`.
- **Spam & abuse mitigation:** Hidden honeypot field (`website`) and per-IP sliding-window rate limiting (`5` requests / `10` minutes). Note: in multi-instance serverless environments, consider backing rate limiting with a distributed store (e.g., Upstash Redis).
- **CORS:** Serverless `api/contact.ts` only reflects origins explicitly listed in `ALLOWED_ORIGINS`.
- **Headers:** `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin` are applied.

---

## 20. Deployment Procedure

### Option A — Vercel (Recommended for Static + Serverless)

1. Push the repository to GitHub/GitLab.
2. Import the project into Vercel (Framework Preset: **Vite**).
3. Build command: `npm run build` · Output directory: `dist`.
4. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in Project Settings → Environment Variables.
5. Attach custom domain `huisvancijfers.nl` and complete DNS verification.
6. Vercel automatically exposes `api/contact.ts` at `POST /api/contact`.

### Option B — Node.js VPS / Container Hosting

1. Install dependencies: `npm ci`.
2. Build the frontend: `npm run build`.
3. Set `NODE_ENV=production`, `PORT=3000`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL`.
4. Run the server with `npx tsx server.ts` (or compile `server.ts` to JS with `esbuild` before running `node`).
5. Place behind a TLS-terminating reverse proxy (Nginx / Caddy / Cloudflare) for HTTPS.

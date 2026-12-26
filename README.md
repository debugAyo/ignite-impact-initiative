# Ignite Impact Initiative — Official Website

A production-grade, responsive multi-page website built for **Ignite Impact Initiative** with **React 18**, **Vite**, **TypeScript**, and **Tailwind CSS**.

## Brand Mandate

- **Vision:** Our vision is to help 2 billion people discover and maximize their potential.
- **Mission:** Our mission is to help 2 billion people discover and maximize their potential through leadership programmes, faith events, the media, and philanthropy.
- **Brand Colors:** Red (`#DC2626`), Orange (`#F97316`), Black (`#09090B`), and White (`#FFFFFF`).
- **Contact Email:** `igniteimpactinitiative@gmail.com`
- **Phone / WhatsApp:** `08135456993` (`+234 813 545 6993`)

## Pages & Features

- **Home (`/`)** — Cinematic hero, animated mandate counters, Vision & Mission spread, Four Pillars showcase, live summit countdown, upcoming events preview, testimonials, and newsletter signup.
- **About (`/about`)** — Organization story, Core Values, 4-phase Roadmap to 2 Billion, Leadership showcase, and FAQ accordion.
- **Leadership Programmes (`/programs`)** — 4 structured leadership tracks with interactive cohort application modal.
- **Faith Events (`/events`)** — Featured Global Summit countdown, category filter tabs, and event RSVP modal.
- **Media Center (`/media`)** — Featured keynote, filterable talks/podcasts/films/articles gallery, and reader modal.
- **Philanthropy (`/philanthropy`)** — Strategic impact allocation bars, One-Time/Monthly giving widget (`NGN` / `USD`, Paystack-ready), institutional sponsorship link, and volunteer registration.
- **Contact (`/contact`)** — One-click copy email, call & WhatsApp actions, office hours, and validated inquiry form.

## Running Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` folder directly to **Vercel**, **Netlify**, or **Cloudflare Pages** (with SPA rewrite rules to `index.html`).

## Customization

- **Brand info, email, phone & socials:** Edit `src/config/site.ts`.
- **Programs, events, media & FAQs:** Edit the files under `src/data/`.
- **Connect live emails & payments:** Wire your preferred provider (Formspree, Resend, Paystack, Flutterwave, or Stripe) in `src/services/submissions.ts`.

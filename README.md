# HoneyDew — Landing Page

A high-converting, fully responsive SaaS landing page for **HoneyDew**, the
digital marketplace where creators, teachers, marketers, and students buy and
sell digital products.

Built with **Next.js (App Router)**, **React**, **Tailwind CSS**, and
**Lucide React** icons.

## Design system

- **Style:** Minimalist and modern, inspired by Linear / Vercel.
- **Palette:** Clean white background, dark-gray text, vibrant `#1f6d1a` accent.
- **Typography:** Geist — a clean sans-serif.
- **Interactivity:** Sticky navbar, smooth hover/lift effects on buttons and cards.
- **Responsive:** Mobile, tablet, and desktop layouts.

## Sections

- **Navbar** — sticky, blurred backdrop, collapsible mobile menu.
- **Hero** — bold headline, sub-headline, and a primary "Join Waitlist" CTA.
- **Features** — responsive benefit grid with crisp iconography.
- **Social proof** — trusted-by logo placeholders and testimonial cards.
- **Pricing** — Starter & Pro tiers with a clearly recommended plan.
- **Waitlist** — final conversion band with an email capture form.
- **Footer** — link columns, copyright, and social icons.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the page.

## Scripts

- `npm run dev` — start the development server.
- `npm run build` — create a production build.
- `npm run start` — run the production build.
- `npm run lint` — run ESLint.

## Project structure

```
src/
  app/
    layout.tsx      # Root layout, fonts, metadata
    page.tsx        # Landing page composition
    globals.css     # Tailwind + design tokens
  components/
    Navbar.tsx
    Hero.tsx
    Features.tsx
    SocialProof.tsx
    Pricing.tsx
    Waitlist.tsx
    Footer.tsx
```

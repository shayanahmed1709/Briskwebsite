# BRISK — Cybersecurity + Digital Products

BRISK's responsive marketing website, built with the Next.js App Router.

## Stack

- Next.js 15 App Router
- Tailwind CSS (custom BRISK theme)
- React 18
- Framer Motion, GSAP, and Lenis

## Getting started

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Use Node.js 18.18 or newer.

## Hero video

The hero plays `public/videos/hero-loop.mp4`. The original `hero.mp4` source is
kept for regenerating the loop when the footage is updated.

## Verify and deploy

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

The production server should be served over HTTPS. Public routes, metadata,
the sitemap, and security headers are configured in the app.

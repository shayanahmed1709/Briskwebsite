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

## Backend setup (Vercel + Supabase)

The app's backend uses Supabase Auth/PostgreSQL and Resend for team notifications.
Copy `.env.example` to `.env.local` for local work. Configure the same values in
Vercel Project Settings → Environment Variables:

- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only; never expose or commit this value)
- `RATE_LIMIT_SALT` (generate a unique random secret)
- `RESEND_API_KEY` and `RESEND_FROM_EMAIL` (verify the sender domain with Resend)
- `NEXT_PUBLIC_META_PIXEL_ID` when Meta provides the Pixel ID
- `META_ACCESS_TOKEN` and `META_GRAPH_API_VERSION` for server-side Conversions API events (server-only)

Apply every SQL file in `supabase/migrations/` to the Supabase project in
filename order before enabling the forms. This includes the follow-up migration
that fixes the submission rate-limit function. Configure Supabase Auth email confirmation,
the production site URL, and redirect URL `https://YOUR_DOMAIN/auth/callback`
(or allow that path in the redirect URL pattern).
The SQL migration enables row-level security, hashes rate-limit identities,
and creates all backend tables and policies.

Administrator accounts are not created through the public client signup page.
Create the first administrator once in Supabase Auth:

1. Open **Authentication → Users → Add user** in the Supabase dashboard.
2. Enter the administrator email and a strong temporary password.
3. Mark the user as confirmed (or have them confirm the email).
4. Copy the user's UUID from the Auth users table.
5. Promote only that account using the Supabase SQL editor:

```sql
update public.profiles
set role = 'admin', account_status = 'approved'
where email = 'YOUR_ADMIN_EMAIL';
```

The administrator can then sign in at `/admin`. The login page redirects
non-administrator accounts back to the client portal.

If the promotion query reports zero rows, apply
`supabase/migrations/202612150003_backfill_missing_profiles.sql` first. This
creates missing profile rows for existing Supabase Auth users without changing
their roles or approval status.

If login reports `Invalid API key`, verify the Vercel production environment
has the URL and **anon/publishable key** from the same Supabase project:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Use the anon/publishable key, never the service-role or secret key. Redeploy
after changing either variable.

Public contact and consultation forms save to the dashboard and attempt team
email notification. A consultation is a preferred-time request, not a calendar
reservation. Client signup requires email confirmation and manual approval.
Newsletter addresses are collected only with explicit consent. Meta Pixel
PageView, Lead, and Schedule events run only after analytics consent and when
`NEXT_PUBLIC_META_PIXEL_ID` is set. Lead and Schedule events are also sent via
the Conversions API when both server-only Meta variables are configured; browser
and server event IDs are paired for deduplication. No Meta credentials are
currently configured.

The app can be hosted on Vercel while GoDaddy is used as the domain registrar;
connect the domain in Vercel and point its DNS records there. Do not put
Supabase or Resend secrets in client-side `NEXT_PUBLIC_` variables.

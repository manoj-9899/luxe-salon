# Production Launch Checklist — Luxe Studio Salon & Spa

Step-by-step guide for deploying the Next.js site to production. Complete every section before announcing the site publicly.

**Stack:** Next.js 16 (App Router) · Supabase · Vercel (recommended) or Node hosting  
**Target domain:** `https://luxe-studio.com` (update if client uses a different domain)

---

## Quick reference

| Area | Doc section | Blocking? |
|------|-------------|-----------|
| Environment variables | [§1](#1-environment-variables) | Yes |
| Supabase (migrations + auth) | [§2](#2-supabase-setup) | Yes |
| Admin user bootstrap | [§2.8](#28-admin-auth-bootstrap) | Yes (for `/admin`) |
| Site content & config | [§3](#3-pre-deploy-code--content) | Yes |
| Domain & SSL | [§5](#5-domain-setup) | Yes |
| Forms E2E test | [§8](#8-pre-launch-testing) | Yes |
| Admin login E2E | [§8.5](#85-admin-portal--auth) | Yes (if using dashboard) |
| Search Console | [§6](#6-google-search-console) | Strongly recommended |
| Analytics | [§4](#4-analytics-setup) | Recommended |
| Performance | [§7](#7-performance-checks) | Recommended |
| Backups | [§9](#9-backup-procedures) | Recommended |

---

## 1. Environment variables

### 1.1 Required variables

Set these in **Vercel → Project → Settings → Environment Variables** (Production scope). Never commit real values to git.

| Variable | Scope | Description |
|----------|-------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Production, Preview | Supabase project URL (`https://xxxx.supabase.co`) |
| `SUPABASE_SERVICE_ROLE_KEY` | Production, Preview | Service role secret — **server only** |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Production, Preview | Anon/public key — **required for admin login** (Supabase Auth) |

Without `NEXT_PUBLIC_SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`, all form API routes return **503** and show a WhatsApp fallback to users.

Without `NEXT_PUBLIC_SUPABASE_ANON_KEY`, the admin portal (`/admin`) cannot authenticate — sign-in at `/auth/login` will not work.

### 1.2 Required for admin portal (one-time bootstrap)

These are used by `npm run db:seed-admin` to create the first admin user. They are **not** checked at runtime after seeding.

| Variable | Scope | Description |
|----------|-------|-------------|
| `ADMIN_EMAIL` | Local / CI only | Email for the first `profiles.role = admin` user |
| `ADMIN_INITIAL_PASSWORD` | Local / CI only | Initial password for that user (change after first login in Supabase if desired) |

> **Removed in Phase 4A:** `ADMIN_PASSWORD` and cookie-based admin sessions. Admin access is now Supabase Auth + `profiles.role = admin`.

### 1.3 Recommended for production

| Variable | Default | Description |
|----------|---------|-------------|
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Canonical site URL — sitemap, emails, auth magic-link redirects |
| `ALLOWED_ORIGINS` | *(unset = no origin block)* | Comma-separated list, e.g. `https://luxe-studio.com,https://www.luxe-studio.com` |
| `API_RATE_LIMIT_MAX` | `10` | Max POST requests per IP per window |
| `API_RATE_LIMIT_WINDOW_MS` | `60000` | Rate limit window in milliseconds |

`ALLOWED_ORIGINS` is enforced in `src/middleware.ts` for `/api/*` routes. Set it before launch to block cross-origin abuse.

### 1.4 Email notifications (recommended)

| Variable | Description |
|----------|-------------|
| `SMTP_HOST` | e.g. `smtp.gmail.com` |
| `SMTP_PORT` | e.g. `587` |
| `SMTP_USER` | Gmail address |
| `SMTP_PASS` | Google App Password (not regular Gmail password) |
| `SMTP_FROM` | Display name + from address |
| `OWNER_NOTIFICATION_EMAIL` | Inbox for new lead alerts |

If SMTP vars are unset, **forms still work** — customer/owner emails are skipped silently. Lead rows are always stored in Supabase.

### 1.5 Optional — analytics

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 ID (`G-XXXXXXXXXX`) |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container (`GTM-XXXXXXX`) |

Analytics is **not wired in code yet**. After choosing GA4 or GTM, add the snippet via `src/app/layout.tsx` or `@next/third-parties/google` and set the env var. See [§4 Analytics setup](#4-analytics-setup).

### 1.6 Local development

```bash
cp .env.example .env.local
# Edit .env.local: Supabase URL, service role, anon key, ADMIN_EMAIL, ADMIN_INITIAL_PASSWORD
npm run dev
```

After migrations (§2.2):

```bash
npm run db:seed          # services, gallery, staff, business settings (requires 003 + 004)
npm run db:seed-admin    # first admin user (requires 005)
```

Sign in at `http://localhost:3000/auth/login?next=/admin`.

### 1.7 Verification

After deploy, confirm env vars are loaded:

```bash
# Forms should return 201, not 503
curl -X POST https://YOUR_DOMAIN/api/contact \
  -H "Content-Type: application/json" \
  -H "Origin: https://YOUR_DOMAIN" \
  -d '{"name":"Test","phone":"9876543210","serviceInterest":"hair","website":""}'
```

Expected: `{"success":true,...}` — then **delete the test row** in Supabase.

### 1.8 Security rules

- [ ] `SUPABASE_SERVICE_ROLE_KEY` is **never** prefixed with `NEXT_PUBLIC_`
- [ ] Service role key is not in git history or client-side bundles
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` is safe to expose (RLS protects data) — but still do not commit `.env.local`
- [ ] `.env.local` is in `.gitignore` (default)
- [ ] Production keys differ from development/staging if using separate Supabase projects
- [ ] `ADMIN_INITIAL_PASSWORD` is not set in Vercel production env after bootstrap (seed locally or via secure CI only)

---

## 2. Supabase setup

### 2.1 Create project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard) → **New project**
2. Choose region closest to users (**South Asia (Mumbai)** recommended for Hyderabad)
3. Set a strong database password — store in a password manager
4. Wait for project provisioning (~2 minutes)

### 2.2 Run migrations

Apply all migrations **in order**:

| File | Purpose |
|------|---------|
| `supabase/migrations/001_initial_schema.sql` | Lead tables: `appointments`, `contact_submissions`, `bridal_inquiries`, `service_inquiries` + RLS |
| `supabase/migrations/002_api_rate_limits.sql` | `api_rate_limits` table + `check_api_rate_limit()` RPC |
| `supabase/migrations/003_content_management.sql` | CMS: `service_categories`, `services`, `gallery_images`, `media` storage bucket + RLS |
| `supabase/migrations/004_staff_and_settings.sql` | `staff_members`, `business_settings` singleton + RLS |
| `supabase/migrations/005_profiles_and_auth.sql` | `app_role` enum, `profiles` (1:1 with `auth.users`), signup trigger + RLS |

**Option A — SQL Editor (simplest)**

1. Dashboard → **SQL Editor** → New query
2. Paste and **Run** each file `001` through `005` in order

**Option B — Supabase CLI**

```bash
npm install -g supabase
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
```

### 2.3 Seed content (recommended)

After migrations `003` and `004`:

```bash
npm run db:seed
```

Seeds service categories, services, gallery images, staff members, and business settings from static data files.

Public pages use DB content when seeded; otherwise they fall back to static files in `src/data/`.

### 2.4 Enable Supabase Auth

Dashboard → **Authentication → Providers**:

- [ ] **Email** provider enabled
- [ ] Confirm email (optional for launch — can disable for faster admin onboarding during setup)

Dashboard → **Authentication → URL Configuration**:

| Setting | Local dev | Production |
|---------|-----------|------------|
| **Site URL** | `http://localhost:3000` | `https://luxe-studio.com` |
| **Redirect URLs** | `http://localhost:3000/auth/callback` | `https://luxe-studio.com/auth/callback` |

Required for password login sessions and magic-link sign-in.

### 2.5 Verify schema

Dashboard → **Table Editor** — confirm tables exist:

**Leads (001)**

- `appointments`
- `contact_submissions`
- `bridal_inquiries`
- `service_inquiries`

**Rate limiting (002)**

- `api_rate_limits`

**CMS (003)**

- `service_categories`
- `services`
- `gallery_images`

**Staff & settings (004)**

- `staff_members`
- `business_settings`

**Auth (005)**

- `profiles`

Dashboard → **Database → Functions** — confirm `check_api_rate_limit` exists.

Dashboard → **Storage** — confirm `media` bucket exists (migration 003).

### 2.6 Row Level Security

| Tables | Policy |
|--------|--------|
| Lead + CMS tables | RLS enabled, **no public policies** — API uses service role |
| `profiles` | Users can read/update own row; `profiles.role` is source of truth for authorization |
| `media` bucket | Public read; uploads via admin API only |

Do not add anon insert policies on lead tables unless building client-side Supabase writes.

### 2.7 API keys

Dashboard → **Settings → API**:

| Key | Use |
|-----|-----|
| Project URL | `NEXT_PUBLIC_SUPABASE_URL` |
| `anon` (public) | `NEXT_PUBLIC_SUPABASE_ANON_KEY` — **required** for admin/staff/customer login |
| `service_role` (secret) | `SUPABASE_SERVICE_ROLE_KEY` |

### 2.8 Admin auth bootstrap

After migration `005` and with `ADMIN_EMAIL` + `ADMIN_INITIAL_PASSWORD` in `.env.local`:

```bash
npm run db:seed-admin
```

This creates (or updates) a Supabase Auth user and sets `profiles.role = 'admin'`.

- [ ] Sign in at `/auth/login?next=/admin` with seeded credentials
- [ ] Confirm `/admin` dashboard loads (Leads, Services, Gallery, Staff, Calendar, Settings)
- [ ] Sign out via header → redirects to login
- [ ] `/api/admin/*` returns 401 when not authenticated

**Roles (Phase 4A foundation):**

| Role | Portal | Status |
|------|--------|--------|
| `admin` | `/admin/*` | **Live** — full CMS + leads |
| `staff` | `/staff/*` | Placeholder (auth guard only) |
| `customer` | `/account/*` | Placeholder (auth guard only) |

### 2.9 Production vs staging

| Approach | When to use |
|----------|-------------|
| **Single project** | Small launch; use `status` column to filter test rows |
| **Two projects** | Agency workflow — staging project for QA, production for live |

### 2.10 Lead & email notifications

The site stores leads in Supabase and sends email when SMTP is configured:

- [ ] **Customer confirmation** — sent on successful form submit (if customer provided email)
- [ ] **Owner alert** — sent to `OWNER_NOTIFICATION_EMAIL` on each new lead
- [ ] Email branding reads from **business settings** (DB) when seeded, with static fallback
- [ ] **Supabase Dashboard** — bookmark Table Editor as backup
- [ ] Optional: **Database webhook** for WhatsApp/Slack alerts (not implemented in code)

---

## 3. Pre-deploy code & content

### 3.1 Site configuration

**Static config** — edit `src/data/site.ts` before production deploy:

- [ ] `url` — production domain (`https://luxe-studio.com`)
- [ ] `phone` / `phoneDisplay` — real salon number
- [ ] `email` — monitored inbox
- [ ] `whatsapp` — business WhatsApp (country code, no `+`)
- [ ] `address` — matches Google Business Profile exactly
- [ ] `hours` — current opening hours
- [ ] `social.instagram`, `social.facebook`, `social.google` — live profile URLs
- [ ] `rating.score` / `rating.count` — match Google Business (avoid stale claims)

`siteConfig.url` drives canonical URLs, sitemap, and OG images via `src/lib/seo/constants.ts`.

**Note:** Footer, header, and WhatsApp FAB still read from `site.ts` (client shell). Contact page, homepage hero, JSON-LD on `/contact`, and email footers use **Admin → Settings** (`business_settings` table) when migration `004` is applied and seeded. After launch, verify contact page matches in-studio details.

**CMS content** — manage via `/admin` after auth bootstrap (§2.8):

- [ ] Services & gallery — or run `npm run db:seed` then tweak in admin
- [ ] Staff profiles — About page + Featured Experts
- [ ] Business settings — phone, hours, hero text, social links

### 3.2 Images

- [ ] Replace Unsplash placeholders per `docs/ImageRequirements.md`
- [ ] Update `src/lib/images.ts` with production URLs or `/public` paths
- [ ] If using a new image host, add `remotePatterns` in `next.config.ts`

### 3.3 Copy & legal

- [ ] Review `src/data/copy.ts` for final client-approved text
- [ ] Privacy policy and terms reflect real business name and contact (`/legal/*`)
- [ ] Bridal package prices match in-studio pricing

### 3.4 Build verification

```bash
npm ci
npm run build
npm start
# Smoke test at http://localhost:3000
```

Build must pass with **zero TypeScript errors**.

```bash
npm run lint   # 0 errors expected
```

Admin routes (require auth): `/admin`, `/admin/leads`, `/admin/customers`, `/admin/services`, `/admin/gallery`, `/admin/staff`, `/admin/calendar`, `/admin/settings`.

Auth routes: `/auth/login`, `/auth/callback`, `/auth/logout`.

---

## 4. Analytics setup

Analytics is **optional at launch** but strongly recommended for measuring bookings and bridal enquiries.

### 4.1 Google Analytics 4 (recommended)

1. [analytics.google.com](https://analytics.google.com) → Admin → **Create property**
2. Property name: `Luxe Studio Salon`
3. Data stream → **Web** → enter production URL
4. Copy **Measurement ID** (`G-XXXXXXXXXX`)
5. Add to hosting env: `NEXT_PUBLIC_GA_MEASUREMENT_ID`
6. Implement tracking (choose one):
   - **Next.js third-parties:** `@next/third-parties/google` in `src/app/layout.tsx`
   - **GTM:** load container via `NEXT_PUBLIC_GTM_ID` instead

### 4.2 Events to track (conversion goals)

| Event | Trigger | Priority |
|-------|---------|----------|
| `book_appointment_submit` | Booking wizard success | High |
| `bridal_inquiry_submit` | Bridal form success | High |
| `contact_submit` | Contact form success | High |
| `whatsapp_click` | WhatsApp FAB / link clicks | Medium |
| `phone_click` | `tel:` link clicks | Medium |

Wire these when analytics is added — forms currently do not emit GA events.

### 4.3 Google Tag Manager (alternative)

Use GTM if the client wants to manage pixels without redeploying:

1. Create container at [tagmanager.google.com](https://tagmanager.google.com)
2. Add GA4 Configuration tag
3. Set `NEXT_PUBLIC_GTM_ID` in production env
4. Inject GTM script in root layout

### 4.4 Privacy compliance

- [ ] Mention analytics cookies in `/legal/privacy-policy`
- [ ] If serving EU visitors, plan cookie consent banner (not implemented)

### 4.5 Other tools (optional)

| Tool | Purpose |
|------|---------|
| **Microsoft Clarity** | Heatmaps, session recordings — free |
| **Meta Pixel** | Instagram ad attribution |
| **Google Ads conversion** | Paid search tracking |

---

## 5. Domain setup

### 5.1 DNS records (Vercel)

1. Push repo to GitHub/GitLab
2. [vercel.com](https://vercel.com) → Import project → select repo
3. Vercel → Project → **Settings → Domains**
4. Add `luxe-studio.com` and `www.luxe-studio.com`

Vercel will provide DNS records. Typical setup at your registrar:

| Type | Name | Value |
|------|------|-------|
| `A` | `@` | `76.76.21.21` (Vercel apex) |
| `CNAME` | `www` | `cname.vercel-dns.com` |

*(Values may differ — use exactly what Vercel shows.)*

### 5.2 SSL / HTTPS

- [ ] Vercel provisions SSL automatically once DNS propagates (usually &lt; 1 hour)
- [ ] Set **primary domain** in Vercel (recommend apex `luxe-studio.com`)
- [ ] Enable redirect: `www` → apex (or apex → `www` — pick one, not both indexed)
- [ ] `Strict-Transport-Security` header is set in `src/middleware.ts`

### 5.3 Canonical URL consistency

After domain is live:

- [ ] `siteConfig.url` in `src/data/site.ts` matches live domain
- [ ] Visit `https://YOUR_DOMAIN/sitemap.xml` — all URLs use HTTPS production domain
- [ ] Visit `https://YOUR_DOMAIN/robots.txt` — sitemap line points to production URL

### 5.4 Email (optional)

If using `@luxestudio.com` email:

- [ ] Configure MX records at registrar (Google Workspace, Zoho, etc.)
- [ ] Set `siteConfig.email` to a monitored address
- [ ] Test send/receive before launch

---

## 6. Google Search Console

### 6.1 Verify ownership

1. [search.google.com/search-console](https://search.google.com/search-console)
2. **Add property** → URL prefix: `https://luxe-studio.com`
3. Verify via one of:
   - **DNS TXT record** (recommended for apex domain)
   - **HTML file** upload to `/public`
   - **Google Analytics** (if GA is installed)

### 6.2 Submit sitemap

1. Search Console → **Sitemaps**
2. Submit: `https://luxe-studio.com/sitemap.xml`
3. Wait 24–72 hours for indexing status

Sitemap is generated by `src/app/sitemap.ts` and includes all static pages, service routes, and gallery categories.

### 6.3 Google Business Profile

Align with JSON-LD in `src/lib/seo/schemas.ts`:

- [ ] Business name matches `siteConfig.name`
- [ ] Address matches `siteConfig.address.full`
- [ ] Phone matches `siteConfig.phone`
- [ ] Hours match `siteConfig.hours`
- [ ] Website URL set to production domain
- [ ] Link `siteConfig.social.google` to verified profile
- [ ] Upload same photography as website where possible

### 6.4 Post-launch monitoring

- [ ] **URL Inspection** — request indexing for `/`, `/bridal`, `/services`, `/book-appointment`
- [ ] Monitor **Coverage** for crawl errors
- [ ] Check **Core Web Vitals** report after 28 days of traffic

---

## 7. Performance checks

### 7.1 Lighthouse targets

Run in Chrome DevTools (Incognito, mobile + desktop) on key pages:

| Page | Performance | Accessibility | Best practices | SEO |
|------|-------------|---------------|----------------|-----|
| `/` | ≥ 90 | ≥ 95 | ≥ 95 | 100 |
| `/bridal` | ≥ 85 | ≥ 95 | ≥ 95 | 100 |
| `/book-appointment` | ≥ 90 | ≥ 95 | ≥ 95 | — |
| `/services/hair/keratin-treatment` | ≥ 85 | ≥ 95 | ≥ 95 | 100 |

### 7.2 Core Web Vitals (field data)

After launch, monitor in Search Console → **Experience → Core Web Vitals**:

| Metric | Target |
|--------|--------|
| LCP (Largest Contentful Paint) | &lt; 2.5 s |
| INP (Interaction to Next Paint) | &lt; 200 ms |
| CLS (Cumulative Layout Shift) | &lt; 0.1 |

Hero images are the main LCP element — use optimised WebP/JPEG per `docs/ImageRequirements.md`.

### 7.3 Production optimisations already in place

- Next.js Image component with `remotePatterns` for CDN images
- Font loading via `next/font` (Inter, Playfair Display) with `display: swap`
- Static generation for marketing pages (`○` and `●` routes in build output)
- Security headers via middleware (HSTS, X-Frame-Options, etc.)
- `prefers-reduced-motion` respected in `globals.css`

### 7.4 Pre-launch performance tasks

- [ ] Replace large Unsplash heroes with compressed client images (WebP, &lt; 300 KB hero target)
- [ ] Run `npm run build` and confirm no bundle warnings
- [ ] Test on **3G throttled** mobile (Chrome DevTools) — homepage interactive &lt; 5 s
- [ ] Verify Framer Motion does not block first paint on slow devices
- [ ] Confirm WhatsApp FAB and sticky mobile bar do not cause CLS

### 7.5 Vercel-specific

- [ ] Enable **Vercel Analytics** (optional, free tier) for Web Vitals
- [ ] Set **Production Branch** to `main`
- [ ] Disable **Preview deployments** indexing (`X-Robots-Tag: noindex` on `*.vercel.app` — Vercel default for previews)

### 7.6 Uptime monitoring (recommended)

| Service | Free tier | Check |
|---------|-----------|-------|
| [UptimeRobot](https://uptimerobot.com) | 50 monitors | `GET /` every 5 min |
| Vercel Notifications | Built-in | Deploy failures |

Add a second monitor for `POST /api/contact` health (expect 400 on empty body — proves API is up).

---

## 8. Pre-launch testing

### 8.1 Forms (blocking)

Test on **production URL** with real Supabase connected:

| Form | Page | API route | Verify in Supabase |
|------|------|-----------|-------------------|
| Booking wizard | `/book-appointment` | `POST /api/appointments` | `appointments` table |
| Contact | `/contact` | `POST /api/contact` | `contact_submissions` |
| Bridal inquiry | `/bridal#inquiry` | `POST /api/bridal-inquiries` | `bridal_inquiries` |
| Service inquiry | `/services/hair/haircut` | `POST /api/service-inquiries` | `service_inquiries` |

For each form:

- [ ] Valid submission returns success UI
- [ ] Row appears in Supabase with correct fields
- [ ] Honeypot filled → silently rejected (no row)
- [ ] Rate limit triggers after 10 rapid submits (429 response)
- [ ] API outage shows WhatsApp fallback (test by temporarily removing env vars on preview only)

### 8.2 Mobile devices

- [ ] iOS Safari — booking flow, sticky bars, forms
- [ ] Android Chrome — same
- [ ] WhatsApp deep links open correctly (`wa.me/919876543210`)
- [ ] Phone `tel:` links dial correctly
- [ ] Google Maps embed loads on `/contact`

### 8.3 SEO smoke test

- [ ] `/robots.txt` accessible
- [ ] `/sitemap.xml` lists all expected URLs
- [ ] View source on `/` — JSON-LD `BeautySalon` present
- [ ] View source on `/bridal` — `FAQPage` schema present
- [ ] OG image renders: `/og?title=Test&subtitle=Hyderabad&tag=Salon`
- [ ] `/book-appointment/confirmation` has `noindex` (check meta robots)

### 8.4 Security smoke test

- [ ] `SUPABASE_SERVICE_ROLE_KEY` not visible in browser Network tab or page source
- [ ] API returns 403 when `Origin` header does not match `ALLOWED_ORIGINS`
- [ ] Security headers present: `curl -I https://YOUR_DOMAIN`

### 8.5 Admin portal & auth

Test on **production URL** (or staging) after `db:seed-admin`:

| Check | How | Expected |
|-------|-----|----------|
| Login | `/auth/login?next=/admin` | Email + password works |
| Magic link | Same page → Magic link tab | Email received; callback lands on `/admin` |
| Session | Refresh `/admin` while logged in | Stays authenticated |
| Logout | Sign out in admin header | Redirects to login; `/admin` blocked |
| API guard | `GET /api/admin/services` without cookie | 401 Unauthorized |
| Role guard | Non-admin user (if any) → `/admin` | Redirect to login or forbidden |
| CMS persist | Edit setting in `/admin/settings` | Contact page / hero reflect change within ~1 min |
| Calendar | `/admin/calendar` | Loads appointments; status update saves |

- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` set in production env
- [ ] Supabase Auth redirect URLs include production `/auth/callback`
- [ ] Admin password rotated if `ADMIN_INITIAL_PASSWORD` was weak

---

## 9. Backup procedures

### 9.1 Supabase database

| Method | Frequency | Retention |
|--------|-----------|-----------|
| **Supabase automated backups** | Daily (Pro plan+) | 7 days default |
| **Manual SQL dump** | Before schema changes | Keep 3 versions |
| **Point-in-time recovery** | Continuous (Pro plan+) | Per plan |

**Free tier:** no automated backups — export manually before launch.

**Manual export (all plans):**

1. Dashboard → **Database → Backups** (Pro) or use `pg_dump` via connection string
2. Settings → **Database → Connection string** → URI (use service role in secure environment only)

```bash
# Example — run from secure machine, never commit output
pg_dump "postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres" \
  --schema=public \
  --no-owner \
  -f luxe-studio-backup-$(date +%Y%m%d).sql
```

### 9.2 What to back up

| Asset | Location | Backup method |
|-------|----------|---------------|
| Lead data | Supabase tables | DB backup / export |
| CMS content | `services`, `gallery_images`, `staff_members`, `business_settings` | DB backup / export |
| Auth users | Supabase Auth + `profiles` | DB backup; user export via Dashboard |
| Schema | `supabase/migrations/` | Git (already versioned) |
| Env secrets | Vercel dashboard | Password manager (1Password, Bitwarden) |
| Site code | GitHub | Git remote |
| Client photography | `/public` or CDN / `media` bucket | Cloud storage (Drive, S3) |
| DNS / domain | Registrar | Export zone file annually |

### 9.3 Recovery scenarios

| Scenario | Recovery steps |
|----------|----------------|
| **Accidental row delete** | Restore from Supabase backup or PITR (Pro) |
| **Bad migration** | Re-run previous migration SQL from git; restore dump if needed |
| **Vercel deploy breaks site** | Vercel → Deployments → **Rollback** to last good deploy |
| **Domain DNS misconfiguration** | Restore zone file from registrar backup |
| **Leaked service role key** | Supabase → Settings → API → **Rotate** service role key → update Vercel env → redeploy |
| **Admin account compromised** | Supabase → Authentication → Users → reset password; verify `profiles.role`; rotate if needed |

### 9.4 Backup schedule (recommended)

| Task | When |
|------|------|
| Verify Supabase backup enabled | Before launch |
| Manual SQL export | Launch day |
| Export leads CSV | Weekly (first month), then monthly |
| Test restore procedure | Quarterly |
| Rotate `SUPABASE_SERVICE_ROLE_KEY` | Annually or on staff change |

---

## 10. Deployment steps (Vercel)

### 10.1 First production deploy

```text
1. Push main branch to GitHub
2. Vercel → Import repository
3. Framework preset: Next.js (auto-detected)
4. Build command: npm run build
5. Output: .next (default)
6. Add environment variables (§1)
7. Deploy
8. Attach custom domain (§5)
9. Run pre-launch tests (§8)
10. Submit sitemap (§6)
```

### 10.2 Subsequent releases

```text
1. Merge PR to main
2. Vercel auto-deploys
3. Smoke test production
4. If migration required → run SQL in Supabase first, then deploy
```

### 10.3 Rollback

Vercel → **Deployments** → previous deployment → **⋯** → **Promote to Production**

---

## 11. Launch day sequence

Execute in order on launch day:

```text
T-24h   Run migrations 001–005 on production Supabase (if not done)
T-24h   npm run db:seed && npm run db:seed-admin (secure environment)
T-24h   Configure Supabase Auth URLs + enable Email provider
T-24h   Set all production env vars in Vercel (incl. anon key, SMTP)
T-4h    Final content review — site.ts + Admin → Settings
T-2h    Deploy to production
T-1h    Full form E2E on production URL
T-1h    Admin login/logout + one CMS save test (§8.5)
T-1h    Lighthouse pass on / and /bridal
T-0h    DNS cutover (if not already live)
T+0h    Verify HTTPS, sitemap, robots.txt
T+1h    Submit sitemap to Search Console
T+1h    Update Google Business Profile website link
T+1h    Post launch announcement on Instagram
T+24h   Check Supabase for first real leads
T+7d    Review Search Console coverage + Analytics
```

---

## 12. Post-launch backlog

Not blocking launch — track for v1.1+:

- [ ] **Staff portal** (`/staff`) — calendar, limited lead access (auth foundation ready)
- [ ] **Customer portal** (`/account`) — booking history, profile (auth foundation ready)
- [ ] Migrate footer/header/WhatsApp FAB to `business_settings` (currently static `site.ts`)
- [ ] GA4 event tracking on form submissions
- [ ] Replace placeholder photography (`docs/ImageRequirements.md`)
- [ ] Cookie consent banner (if required)
- [ ] E2E automated tests (Playwright)
- [ ] Staging environment with separate Supabase project
- [ ] Staff scheduling / availability engine
- [ ] Supabase webhook for WhatsApp lead alerts (optional redundancy to SMTP)

---

## Related documentation

| Document | Purpose |
|----------|---------|
| `docs/ClientGuide.md` | Client-facing feature list and how to test each one |
| `docs/Operations.md` | Complete list of operations (public, admin, API, dev) |
| `docs/ProductionAudit.md` | Technical audit and remediation log |
| `docs/SEO.md` | SEO system architecture |
| `docs/ImageRequirements.md` | Photography brief for production assets |
| `docs/ClientRequirements.md` | Original project requirements |
| `.env.example` | Environment variable template |
| `README.md` | Developer setup |

---

*Last updated: June 2026 — includes migrations 003–005, CMS admin, Supabase Auth (Phase 4A). Re-run before each major release or domain change.*

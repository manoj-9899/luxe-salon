# Production Audit — Luxe Studio Salon & Spa

**Audit date:** June 17, 2026  
**Auditor role:** Senior Technical Architect / Agency QA Lead  
**Scope:** Full-stack Next.js 16 application (39 routes, 4 API endpoints, Supabase backend)  
**Build status:** Passing after remediation

---

## Executive Summary

The codebase is well-structured for a premium salon marketing site with lead capture. Architecture follows App Router conventions, TypeScript is strict with no `any` abuse, and the Supabase API layer uses Zod validation, honeypots, and RLS.

**Pre-audit blockers:** Missing SEO infrastructure, serverless-unsafe rate limiting, mobile sticky-bar collision on service pages, no error boundaries, incomplete metadata/schema, and accessibility gaps on forms.

**Remediation:** All **Critical** and **High** issues identified below have been fixed in this pass. Medium and Nice-to-have items remain as a launch backlog.

---

## Audit Scorecard

| Area | Pre-audit | Post-remediation | Notes |
|------|-----------|------------------|-------|
| Architecture | B+ | A- | Clean separation; API pipeline solid |
| TypeScript | A | A | Strict mode, typed Supabase schema |
| Security | C+ | B+ | Headers, origin check, DB rate limits added |
| Accessibility | C | B | Skip link, aria on forms; more work possible |
| SEO | D+ | B+ | Sitemap, robots, JSON-LD, OG image |
| Mobile | C | B+ | Sticky bar conflict resolved |
| Performance | B | B | Unsplash CDN still a dependency |
| Conversion | B | B+ | WhatsApp fallback on API outage |
| UX consistency | B | B | Premium design system applied |
| Code duplication | C+ | C+ | Forms share patterns; hook refactor deferred |

---

## Critical Issues

### C1 — No `sitemap.xml` or `robots.txt` (SEO)

**Impact:** Search engines cannot efficiently discover 35+ pages.  
**Status:** ✅ **Fixed**  
**Resolution:** Added `src/app/sitemap.ts` (all static, category, service, gallery routes) and `src/app/robots.ts` (disallows `/api/` and confirmation page).

### C2 — In-memory API rate limiting (Security / Production)

**Impact:** Rate limits reset per serverless instance; ineffective under load or attack.  
**Status:** ✅ **Fixed**  
**Resolution:** Added `supabase/migrations/002_api_rate_limits.sql` with `check_api_rate_limit()` RPC. `src/lib/api/rate-limit.ts` now uses Supabase in production with in-memory fallback only when DB is unavailable.

### C3 — Double sticky bars on service detail (Mobile UX)

**Impact:** `StickyMobileBar` + `StickyServiceBar` both visible below `lg` on `/services/[category]/[slug]` — cluttered UI, conversion friction.  
**Status:** ✅ **Fixed**  
**Resolution:** `StickyMobileBar` now hides on service detail URLs via regex. `StickyServiceBar` uses `safe-bottom`, backdrop blur, and dedicated layout padding (`services/[category]/[slug]/layout.tsx`).

### C4 — Supabase env not configured (Operational)

**Impact:** All form submissions return 503 without `.env.local`.  
**Status:** ⚠️ **Documented** (cannot auto-fix — requires client credentials)  
**Action:** Copy `.env.example` → `.env.local`, run migrations, set production env in hosting dashboard.

---

## High Priority Issues

### H1 — Missing `metadataBase`, canonical URLs, OG images

**Impact:** Social shares and search snippets lack absolute URLs and preview images.  
**Status:** ✅ **Fixed**  
**Resolution:** `metadataBase` in root layout; `src/lib/seo.ts` helpers; dynamic `src/app/opengraph-image.tsx` and `src/app/icon.tsx`.

### H2 — No structured data (JSON-LD)

**Impact:** Missed rich results for local business, breadcrumbs.  
**Status:** ✅ **Fixed**  
**Resolution:** `LocalBusiness` schema in root layout; `BreadcrumbList` emitted from `Breadcrumbs` component.

### H3 — No error boundaries or custom 404

**Impact:** Unhandled errors show generic Next.js UI; poor brand experience.  
**Status:** ✅ **Fixed**  
**Resolution:** Added `src/app/error.tsx`, `global-error.tsx`, `not-found.tsx`.

### H4 — No security headers

**Impact:** Missing HSTS, frame denial, MIME sniffing protection.  
**Status:** ✅ **Fixed**  
**Resolution:** `src/middleware.ts` sets `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`. API origin validation when `ALLOWED_ORIGINS` is set.

### H5 — Form accessibility gaps

**Impact:** Screen readers don't associate errors with fields; selects lack `htmlFor`.  
**Status:** ✅ **Fixed** (partial — core forms)  
**Resolution:** `aria-invalid` / `aria-describedby` on contact and booking fields; `id` on Select triggers; `aria-pressed` on time slots; gallery `aria-label` on lightbox triggers.

### H6 — No favicon / app icon

**Impact:** Browser tab shows generic icon; unprofessional in bookmarks.  
**Status:** ✅ **Fixed**  
**Resolution:** `src/app/icon.tsx` (generated PNG).

### H7 — `submitToApi` fragile JSON parsing

**Impact:** Non-JSON error responses crash form handlers.  
**Status:** ✅ **Fixed**  
**Resolution:** Content-type check, structured fallback errors, `NETWORK_ERROR` code.

### H8 — Forms fail without WhatsApp fallback

**Impact:** 503 from missing Supabase leaves users stranded.  
**Status:** ✅ **Fixed**  
**Resolution:** `FormError` shows "Book via WhatsApp instead" when `SERVICE_UNAVAILABLE`.

### H9 — Booking wizard missing field-level errors

**Impact:** Validation failures only show generic message.  
**Status:** ✅ **Fixed**  
**Resolution:** `getFieldErrors` wired in booking wizard step 3.

### H10 — README outdated (mock forms)

**Impact:** Developer/onboarding confusion.  
**Status:** ✅ **Fixed**  
**Resolution:** README updated with Supabase setup and API docs.

### H11 — `ALLOWED_ORIGINS` documented but unused

**Impact:** False sense of security in `.env.example`.  
**Status:** ✅ **Fixed**  
**Resolution:** Enforced in `middleware.ts` for `/api/*` routes.

### H12 — Service detail content clipped by sticky bar

**Impact:** Bottom content hidden behind fixed bar on mobile.  
**Status:** ✅ **Fixed**  
**Resolution:** Service detail layout adds `pb-[72px]`; WhatsApp FAB repositioned on service pages.

---

## Medium Priority Issues

### M1 — Form submit boilerplate duplicated

**Files:** `contact-form.tsx`, `bridal-inquiry-form.tsx`, `service-inquiry-form.tsx`, `booking-wizard.tsx`  
**Recommendation:** Extract `useFormSubmit(endpoint)` hook with shared state, honeypot, and error handling.

### M2 — `CTASection` vs `FooterCTABand` duplication

**File:** `src/components/sections/cta-section.tsx`  
**Recommendation:** Single `CTABand` component with variant prop.

### M3 — No skip-to-main link

**Status:** ✅ **Fixed** in this pass (`app-shell.tsx`).

### M4 — Header fully client-side

**File:** `src/components/layout/header.tsx`  
**Impact:** Extra JS on critical path for scroll/mega-menu.  
**Recommendation:** Split static shell + client `HeaderScroll` wrapper.

### M5 — Unsplash placeholder images

**Files:** `src/lib/images.ts`, `instagram-feed.tsx`  
**Impact:** Third-party CDN latency; not client brand assets.  
**Recommendation:** Replace with optimized WebP in `/public` or client CDN before launch.

### M6 — Instagram feed is static placeholder grid

**File:** `src/components/sections/instagram-feed.tsx`  
**Recommendation:** Instagram Basic Display API or embed widget.

### M7 — No `loading.tsx` route skeletons

**Recommendation:** Add for `/book-appointment` and dynamic service routes.

### M8 — Gallery category pages missing meta descriptions

**File:** `src/app/gallery/[category]/page.tsx`  
**Recommendation:** Use `buildPageMetadata()` from `src/lib/seo.ts`.

### M9 — Booking confirmation shows unverified UUID

**File:** `book-appointment/confirmation/page.tsx`  
**Recommendation:** Server-side fetch to verify appointment exists (optional).

### M10 — No admin dashboard for submissions

**Recommendation:** Supabase Studio, Retool, or custom staff portal with authenticated RLS policies.

### M11 — No email/WhatsApp notification on new leads

**Recommendation:** Supabase Edge Function or webhook (Twilio, Resend).

### M12 — IP rate limit key is IP-only

**Recommendation:** Include route prefix (`ip:appointments`) for finer control.

---

## Nice-to-Have Improvements

### N1 — Apple touch icon (`apple-icon.tsx`)

### N2 — Twitter/X handle in metadata

### N3 — `Service` JSON-LD on individual service pages

### N4 — Web Vitals monitoring (Vercel Analytics, Sentry)

### N5 — E2E tests (Playwright) for booking and contact flows

### N6 — i18n for Telugu/Hindi (Hyderabad market)

### N7 — Dark mode toggle (brand is intentionally dark-accent on light)

### N8 — Service worker / offline fallback page

### N9 — A/B test hero CTA copy

### N10 — Consolidate `HoneypotField` removal (legacy export cleanup)

---

## Architecture Review

### Strengths

- **App Router** with static generation for services/gallery (`generateStaticParams`)
- **API layer** centralized in `handleApiPost` — validation, honeypot, rate limit, Supabase insert
- **RLS** enabled on all tables; no public insert policies (service role only)
- **Component taxonomy** — `layout/`, `sections/`, `business/`, `forms/`, `ui/`
- **Design tokens** in `globals.css` with luxury utilities

### Structure

```
src/app/           → Pages + API + SEO (sitemap, robots, OG)
src/components/    → Presentation
src/data/          → Static content (services, bridal, site config)
src/lib/api/       → Handler, errors, rate limit, client
src/lib/supabase/  → Admin client, Database types
src/lib/validations/ → Zod schemas (shared rules)
supabase/migrations/ → Schema + rate limit function
```

### Gaps (backlog)

- No `src/features/` domain modules (acceptable at current scale)
- No integration/E2E test suite
- No CI pipeline config in repo

---

## TypeScript Quality

| Check | Result |
|-------|--------|
| `strict: true` | ✅ |
| Path aliases `@/*` | ✅ |
| Supabase `Database` interface | ✅ |
| Zod `.strict()` on API inputs | ✅ |
| `any` / `@ts-ignore` | None found |
| Exported `TIME_SLOTS` shared | ✅ (post-fix) |

---

## Security Review

| Control | Status |
|---------|--------|
| Service role server-only | ✅ `server-only` import |
| RLS on all tables | ✅ |
| Zod input validation | ✅ |
| Honeypot anti-spam | ✅ |
| Rate limiting | ✅ Supabase RPC |
| Security headers | ✅ Middleware |
| CORS / origin check | ✅ When `ALLOWED_ORIGINS` set |
| Body size limit (16KB) | ✅ |
| Secrets in git | ✅ Only `.env.example` |
| CSP header | ❌ Not added (can break inline styles/OG) |

---

## Accessibility Review

| Item | Status |
|------|--------|
| Skip to main content | ✅ |
| `main#main-content` landmark | ✅ |
| Form labels | ✅ Most fields |
| Error association | ✅ Core forms |
| Focus visible rings | ✅ Inputs/buttons |
| Reduced motion | ✅ CSS + Framer |
| Breadcrumb `aria-current` | ✅ |
| Sticky regions `aria-label` | ✅ |
| Color contrast (gold on ivory) | ⚠️ Spot-check recommended |
| Keyboard gallery lightbox | ⚠️ Arrow keys not implemented |

---

## SEO Review

| Item | Status |
|------|--------|
| `sitemap.xml` | ✅ |
| `robots.txt` | ✅ |
| `metadataBase` | ✅ |
| Per-page titles/descriptions | ✅ Major pages |
| Open Graph image | ✅ Dynamic |
| Twitter cards | ✅ Root layout |
| JSON-LD LocalBusiness | ✅ |
| JSON-LD Breadcrumbs | ✅ |
| Canonical URLs | ✅ Via `buildPageMetadata()` helper (adopt on remaining pages) |
| Confirmation `noindex` | ✅ |

---

## Mobile & Performance

| Item | Status |
|------|--------|
| `100svh` hero | ✅ |
| Safe area insets | ✅ |
| Sticky bar conflict | ✅ Fixed |
| Responsive grids | ✅ |
| `next/image` + `sizes` | ✅ |
| `next/font` swap | ✅ |
| LCP (hero Unsplash) | ⚠️ Replace with self-hosted WebP |
| Client JS (Framer, header) | ⚠️ Moderate bundle |

---

## Conversion Optimization

| Element | Present |
|---------|---------|
| Hero CTAs | ✅ |
| Sticky mobile book bar | ✅ |
| WhatsApp FAB + menu | ✅ |
| Service sticky bar + price | ✅ |
| 3-step booking wizard | ✅ |
| Bridal inquiry with package preselect | ✅ |
| Service inquiry on detail pages | ✅ |
| Trust strip (rating, years) | ✅ |
| Footer CTA band | ✅ |
| API outage WhatsApp fallback | ✅ |

---

## Code Duplication Summary

| Pattern | Locations | Priority |
|---------|-----------|----------|
| Form submit state machine | 4 forms | Medium |
| CTA sections | `cta-section.tsx` | Medium |
| Honeypot markup | Centralized in `HoneypotInput` | Low |
| Success state UI | 4 forms | Low |

---

## Pre-Launch Checklist

- [ ] Run Supabase migrations `001` + `002`
- [ ] Set production environment variables
- [ ] Set `ALLOWED_ORIGINS` to production domain(s)
- [ ] Replace Unsplash images with client photography
- [ ] Update `siteConfig` phone, email, address, social URLs
- [ ] Verify Google Business profile link
- [ ] Submit sitemap in Google Search Console
- [ ] Test all 4 forms end-to-end on staging
- [ ] Test mobile booking flow on iOS Safari + Android Chrome
- [ ] Configure lead notification (email/WhatsApp)
- [ ] Lighthouse audit (target 90+ performance, 100 accessibility)

---

## Files Changed in Remediation

| File | Change |
|------|--------|
| `src/app/sitemap.ts` | New |
| `src/app/robots.ts` | New |
| `src/app/error.tsx` | New |
| `src/app/not-found.tsx` | New |
| `src/app/global-error.tsx` | New |
| `src/app/icon.tsx` | New |
| `src/app/opengraph-image.tsx` | New |
| `src/middleware.ts` | New |
| `src/lib/seo.ts` | New |
| `src/components/seo/json-ld.tsx` | New |
| `supabase/migrations/002_api_rate_limits.sql` | New |
| `src/lib/api/rate-limit.ts` | Supabase RPC |
| `src/lib/api/client.ts` | Hardened fetch |
| `src/app/layout.tsx` | metadataBase, JSON-LD |
| `src/components/layout/app-shell.tsx` | Skip link, main id |
| `src/components/layout/sticky-mobile-bar.tsx` | Hide on service detail |
| `src/components/business/sticky-service-bar.tsx` | Mobile polish |
| `src/components/layout/whatsapp-fab.tsx` | Position fix |
| `src/app/services/[category]/[slug]/layout.tsx` | Bottom padding |
| `src/components/forms/*` | a11y + WhatsApp fallback |
| `src/components/layout/breadcrumbs.tsx` | JSON-LD |
| `README.md` | Updated |

---

*This document should be re-run after major feature additions or before each production release.*

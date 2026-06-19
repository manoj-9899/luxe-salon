# Luxe Studio — Project Operations Reference

Complete list of what can be done in this project: public site, forms, admin portal, auth, APIs, emails, and developer commands.

**Legend**

| Symbol | Meaning |
|--------|---------|
| **Live** | Available now |
| **Placeholder** | Route exists; features not built yet |
| **Dev** | Developer / terminal only |

See [ClientGuide.md](./ClientGuide.md) for how to test each feature.

---

## 1. Public website — browse & view

| Operation | URL / location | Status |
|-----------|----------------|--------|
| View homepage (hero, services, experts, gallery preview, testimonials) | `/` | **Live** |
| Browse all service categories | `/services` | **Live** |
| Browse services in a category | `/services/hair`, `/skin`, `/makeup`, `/spa` | **Live** |
| View service detail (pricing, benefits, FAQ) | `/services/[category]/[slug]` | **Live** |
| View bridal packages & FAQs | `/bridal` | **Live** |
| Browse full gallery | `/gallery` | **Live** |
| Filter gallery by category | `/gallery/hair`, `/makeup`, `/bridal`, `/interior` | **Live** |
| Read about page & team | `/about` | **Live** |
| Read customer reviews | `/reviews` | **Live** |
| View contact page (map, hours, form) | `/contact` | **Live** |
| Read privacy policy | `/legal/privacy-policy` | **Live** |
| Read terms of service | `/legal/terms-of-service` | **Live** |
| Use main navigation & services mega-menu | All public pages | **Live** |
| Call salon (tap-to-call) | `tel:` links | **Live** |
| Open WhatsApp chat | Floating button | **Live** |
| Book from sticky mobile bar | Mobile chrome | **Live** |

**13 service detail pages** (when CMS seeded): haircut, styling, coloring, hair-spa, keratin-treatment, facial, cleanup, detan, party-makeup, engagement-makeup, bridal-makeup, head-spa, body-spa.

---

## 2. Public website — visitor actions (lead capture)

| Operation | Where | Stored in | Status |
|-----------|-------|-----------|--------|
| **Book appointment** (3-step wizard: service → date/time → details) | `/book-appointment` | `appointments` | **Live** |
| Pre-select service when booking | `/book-appointment?service=haircut` | — | **Live** |
| View booking confirmation | `/book-appointment/confirmation` | — | **Live** |
| **Submit contact form** | `/contact` | `contact_submissions` | **Live** |
| **Submit bridal inquiry** | `/bridal` (inquiry section) | `bridal_inquiries` | **Live** |
| **Submit service inquiry** | Any service detail page | `service_inquiries` | **Live** |
| Receive customer confirmation email | On form submit (if email provided + SMTP set) | — | **Live** |
| Trigger owner alert email | On every new lead (if SMTP set) | — | **Live** |
| Fallback to WhatsApp when DB unavailable | Form error path | — | **Live** |

**Lead status values** (set by admin): `pending`, `reviewed`, `contacted`, `confirmed`, `cancelled`, `completed`.

**Automatic protections on forms:** honeypot (bot filter), rate limiting (10 requests/min per IP), field validation.

---

## 3. Authentication

| Operation | URL / method | Who | Status |
|-----------|--------------|-----|--------|
| Sign in with email + password | `/auth/login` | Admin, staff, customer | **Live** |
| Sign in with magic link | `/auth/login` → Magic link tab | Admin, staff, customer | **Live** |
| OAuth callback (after magic link) | `/auth/callback` | System | **Live** |
| Sign out | POST `/auth/logout` or admin header | Logged-in users | **Live** |
| Redirect to intended page after login | `?next=/admin` etc. | — | **Live** |
| Role-based access | `profiles.role` | `admin`, `staff`, `customer` | **Live** |

| Portal | URL | Role | Status |
|--------|-----|------|--------|
| Admin dashboard | `/admin` | `admin` | **Live** |
| Staff portal | `/staff` | `staff` | **Placeholder** |
| Customer account | `/account` | `customer` | **Placeholder** |

**Bootstrap (Dev, one-time):** `npm run db:seed-admin` creates first admin user.

---

## 4. Admin portal — Dashboard (`/admin`)

| Operation | Status |
|-----------|--------|
| View lead counts (bookings, contact, bridal, service) | **Live** |
| View total customers | **Live** |
| View pending leads alert | **Live** |
| View leads-by-type chart | **Live** |
| View leads-by-status chart | **Live** |
| View monthly inquiry trends | **Live** |
| Jump to Leads section | **Live** |

---

## 5. Admin portal — Leads (`/admin/leads`)

| Operation | Status |
|-----------|--------|
| Switch tabs: Bookings / Contact / Bridal / Service inquiries | **Live** |
| View lead list per type (latest 100) | **Live** |
| See pending follow-up count | **Live** |
| **Update lead status** | **Live** |
| Call customer (phone link) | **Live** |
| Open WhatsApp for customer | **Live** |
| Email customer (mailto link) | **Live** |

---

## 6. Admin portal — Customers (`/admin/customers`)

| Operation | Status |
|-----------|--------|
| View customers grouped by phone/email | **Live** |
| Open customer detail | `/admin/customers/[key]` | **Live** |
| View unified activity history (all lead types) | **Live** |
| See per-customer stats | **Live** |

---

## 7. Admin portal — Services (`/admin/services`)

| Operation | Status |
|-----------|--------|
| List all services | **Live** |
| Filter by search, category, status | **Live** |
| Paginate list | **Live** |
| **Create service** | `/admin/services/new` | **Live** |
| **Edit service** | `/admin/services/[id]/edit` | **Live** |
| Set name, slug, category, price, duration, descriptions | **Live** |
| Set benefits list | **Live** |
| Set image URL | **Live** |
| Toggle active/inactive | **Live** |
| Toggle featured | **Live** |
| Delete service | **Live** |
| Changes appear on public site (~60s cache) | **Live** |

---

## 8. Admin portal — Gallery (`/admin/gallery`)

| Operation | Status |
|-----------|--------|
| List gallery images | **Live** |
| Filter by search, category, featured | **Live** |
| Paginate list | **Live** |
| **Add image** | `/admin/gallery/new` | **Live** |
| **Edit image** | `/admin/gallery/[id]/edit` | **Live** |
| Upload image file to Supabase storage | **Live** |
| Set title, alt text, category, featured, sort order | **Live** |
| Toggle active/inactive | **Live** |
| Delete image | **Live** |

**Gallery categories:** hair, makeup, bridal, interior (maps to `transformations` in DB).

---

## 9. Admin portal — Staff (`/admin/staff`)

| Operation | Status |
|-----------|--------|
| List team members | **Live** |
| Filter by search, role, status | **Live** |
| Paginate list | **Live** |
| **Add staff member** | `/admin/staff/new` | **Live** |
| **Edit staff member** | `/admin/staff/[id]/edit` | **Live** |
| Set name, slug, role, bio, experience, specializations | **Live** |
| Upload photo | **Live** |
| Set Instagram URL | **Live** |
| Toggle featured (homepage / about) | **Live** |
| Toggle active/inactive | **Live** |
| Delete staff member | **Live** |

**Staff roles:** salon_manager, senior_stylist, hair_stylist, makeup_artist, bridal_specialist, nail_technician.

---

## 10. Admin portal — Calendar (`/admin/calendar`)

| Operation | Status |
|-----------|--------|
| View appointments in **month** view | **Live** |
| View appointments in **week** view | **Live** |
| View appointments in **day** view | **Live** |
| Navigate dates (prev / next / today) | **Live** |
| Click appointment for detail panel | **Live** |
| **Update appointment status** | **Live** |
| Call / WhatsApp customer from panel | **Live** |
| Status color legend | **Live** |

---

## 11. Admin portal — Settings (`/admin/settings`)

| Operation | Tab | Status |
|-----------|-----|--------|
| Edit salon name, tagline, phone, email, address | Business | **Live** |
| Edit Google Maps URL | Business | **Live** |
| Edit opening hours (per day, open/close/closed) | Hours | **Live** |
| Edit Instagram, Facebook, WhatsApp, YouTube | Social | **Live** |
| Edit homepage hero title, subtitle, CTA | Homepage | **Live** |
| Edit contact email, booking email, WhatsApp number | Contact | **Live** |
| Save settings (updates public contact/hero + email branding) | All | **Live** |

---

## 12. Admin portal — general

| Operation | Status |
|-----------|--------|
| View public website from admin | **Live** |
| Sign out | **Live** |
| Navigate between 8 admin sections | **Live** |

---

## 13. API endpoints

### Public (no auth)

| Method | Endpoint | Operation |
|--------|----------|-----------|
| POST | `/api/appointments` | Create booking |
| POST | `/api/contact` | Create contact submission |
| POST | `/api/bridal-inquiries` | Create bridal inquiry |
| POST | `/api/service-inquiries` | Create service inquiry |

### Admin (requires `admin` role + session)

| Method | Endpoint | Operation |
|--------|----------|-----------|
| POST | `/api/admin/services` | Create service |
| PATCH | `/api/admin/services/[id]` | Update service |
| DELETE | `/api/admin/services/[id]` | Delete service |
| POST | `/api/admin/gallery` | Create gallery image |
| PATCH | `/api/admin/gallery/[id]` | Update gallery image |
| DELETE | `/api/admin/gallery/[id]` | Delete gallery image |
| POST | `/api/admin/staff` | Create staff member |
| PATCH | `/api/admin/staff/[id]` | Update staff member |
| DELETE | `/api/admin/staff/[id]` | Delete staff member |
| PATCH | `/api/admin/settings` | Update business settings |
| PATCH | `/api/admin/leads/status` | Update any lead status |
| POST | `/api/admin/upload` | Upload file to `media` bucket |
| POST | `/api/admin/login` | Deprecated (returns 410) |
| POST | `/api/admin/logout` | Legacy logout helper |

### Auth

| Method | Endpoint | Operation |
|--------|----------|-----------|
| GET | `/auth/callback` | Complete magic-link / OAuth session |
| POST | `/auth/logout` | End session |

---

## 14. Email notifications (when SMTP configured)

| Operation | Trigger | Recipient |
|-----------|---------|-----------|
| Customer booking confirmation | Appointment submitted | Customer email |
| Customer contact confirmation | Contact form submitted | Customer email |
| Customer bridal confirmation | Bridal inquiry submitted | Customer email |
| Customer service inquiry confirmation | Service inquiry submitted | Customer email |
| Owner lead alert | Any of the above | `OWNER_NOTIFICATION_EMAIL` |

Branding in emails reads from **Admin → Settings** when DB is seeded.

---

## 15. SEO & system-generated

| Operation | URL | Status |
|-----------|-----|--------|
| Generate XML sitemap | `/sitemap.xml` | **Live** |
| Serve robots.txt | `/robots.txt` | **Live** |
| Generate Open Graph images | `/og?title=...` | **Live** |
| Inject JSON-LD (salon, FAQ, etc.) | Key public pages | **Live** |
| Mark booking confirmation as noindex | `/book-appointment/confirmation` | **Live** |

---

## 16. Developer & maintenance commands

| Command | Operation | Status |
|---------|-----------|--------|
| `npm run dev` | Start development server | **Dev** |
| `npm run build` | Production build | **Dev** |
| `npm start` | Run production server | **Dev** |
| `npm run lint` | ESLint check | **Dev** |
| `npm run db:seed` | Seed categories, services, gallery, staff, settings | **Dev** |
| `npm run db:seed-admin` | Create/update first admin user | **Dev** |
| `node scripts/set-anon-key.mjs <key>` | Set Supabase anon key in `.env.local` | **Dev** |
| `npm run verify:images` | Check image references | **Dev** |
| `npm run audit:contrast` | Color contrast audit | **Dev** |
| `npm run audit:e2e` | Route smoke audit | **Dev** |

**Supabase migrations** (run in SQL Editor, in order): `001` → `005` — schema, rate limits, CMS, staff/settings, auth profiles.

---

## 17. Not available yet (roadmap)

| Operation | Notes |
|-----------|-------|
| Staff scheduling & calendar tools | `/staff` placeholder |
| Customer booking history & profile | `/account` placeholder |
| Edit header/footer/WhatsApp from admin | Still in `site.ts` code |
| GA4 / GTM event tracking | Env vars exist; snippet not wired |
| Cookie consent banner | Not implemented |
| Automated Playwright E2E tests | Manual testing via ClientGuide |
| Staff availability / booking engine | Not built |
| Supabase webhook → WhatsApp alerts | Optional redundancy to SMTP |

---

## Related docs

| Document | Purpose |
|----------|---------|
| [ClientGuide.md](./ClientGuide.md) | How to test every feature |
| [LaunchChecklist.md](./LaunchChecklist.md) | Production deployment |
| [README.md](../README.md) | Developer setup |

---

*Last updated: June 2026*

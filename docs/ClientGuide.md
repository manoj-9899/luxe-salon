# Luxe Studio Salon & Spa — Client Feature Guide

Complete reference for every feature on the website and admin portal, with step-by-step instructions for testing each one.

**Who this is for:** salon owners, marketing staff, QA testers, and anyone reviewing the site before or after launch.

**Developer setup:** see [README.md](../README.md). **Production deployment:** see [LaunchChecklist.md](./LaunchChecklist.md).

---

## Quick links

| What | URL |
|------|-----|
| Public website | `/` (e.g. `https://your-domain.com/`) |
| Book appointment | `/book-appointment` |
| Admin sign-in | `/auth/login?next=/admin` |
| Admin dashboard | `/admin` |

---

## 1. What this project includes

Luxe Studio is a premium salon marketing website with:

- **Public site** — services, bridal, gallery, reviews, contact, and online booking
- **Lead capture** — four form types stored in Supabase
- **Email notifications** — customer confirmations and owner alerts (when SMTP is configured)
- **Admin portal** — manage leads, customers, services, gallery, staff, calendar, and business settings
- **Authentication** — secure admin login via Supabase Auth

```mermaid
flowchart LR
  Visitor[Website visitor] --> Forms[Lead forms]
  Forms --> Supabase[(Supabase DB)]
  Forms --> Email[SMTP emails]
  Owner[Salon owner] --> Admin[Admin portal]
  Admin --> Supabase
  Admin --> PublicSite[Public site content]
```

---

## 2. Feature overview

| Area | Status | Where |
|------|--------|-------|
| Public marketing pages | **Live** | `/`, `/about`, `/services`, `/bridal`, `/gallery`, `/reviews`, `/contact`, `/legal/*` |
| Online booking wizard | **Live** | `/book-appointment` |
| Lead forms (4 types) | **Live** | Booking, contact, bridal, service inquiry |
| Email confirmations + owner alerts | **Live** (if SMTP configured) | Sent on form submit |
| Admin dashboard (8 sections) | **Live** | `/admin/*` |
| CMS: services, gallery, staff, settings | **Live** | Admin portal |
| Appointment calendar | **Live** | `/admin/calendar` |
| Supabase Auth (admin) | **Live** | `/auth/login` |
| Staff portal | **Placeholder** | `/staff` |
| Customer account | **Placeholder** | `/account` |

---

## 3. Public website

### 3.1 All pages

| Page | URL | What visitors see |
|------|-----|-------------------|
| Home | `/` | Hero, services overview, featured services, featured experts, about snippet, bridal highlight, gallery preview, testimonials, social links, booking CTA |
| Services hub | `/services` | Grid of service categories (Hair, Skin, Makeup, Spa) |
| Category pages | `/services/hair`, `/services/skin`, `/services/makeup`, `/services/spa` | Services in that category with pricing and duration |
| Service detail | `/services/[category]/[slug]` | Full description, benefits, pricing, FAQ, inquiry form |
| Bridal Studio | `/bridal` | Bridal packages, process, FAQ, inquiry form |
| Gallery | `/gallery` | All portfolio images |
| Gallery category | `/gallery/hair`, `/gallery/makeup`, `/gallery/bridal`, `/gallery/interior` | Filtered portfolio |
| About | `/about` | Salon story and team profiles |
| Reviews | `/reviews` | Customer testimonials |
| Contact | `/contact` | Map, hours, phone, contact form |
| Book appointment | `/book-appointment` | 3-step booking wizard |
| Booking confirmation | `/book-appointment/confirmation` | Thank-you page (not indexed by Google) |
| Privacy policy | `/legal/privacy-policy` | Legal text |
| Terms of service | `/legal/terms-of-service` | Legal text |

### 3.2 Service detail pages (13 services)

When the database is seeded, these come from **Admin → Services**. Before seeding, static fallbacks are used.

| Category | Service | URL |
|----------|---------|-----|
| Hair | Haircut | `/services/hair/haircut` |
| Hair | Styling | `/services/hair/styling` |
| Hair | Coloring | `/services/hair/coloring` |
| Hair | Hair Spa | `/services/hair/hair-spa` |
| Hair | Keratin Treatment | `/services/hair/keratin-treatment` |
| Skin | Facial | `/services/skin/facial` |
| Skin | Cleanup | `/services/skin/cleanup` |
| Skin | De-tan | `/services/skin/detan` |
| Makeup | Party Makeup | `/services/makeup/party-makeup` |
| Makeup | Engagement Makeup | `/services/makeup/engagement-makeup` |
| Makeup | Bridal Makeup | `/services/makeup/bridal-makeup` |
| Spa | Head Spa | `/services/spa/head-spa` |
| Spa | Body Spa | `/services/spa/body-spa` |

### 3.3 Homepage sections

| Section | Content source |
|---------|----------------|
| Hero (title, subtitle, CTA) | **Admin → Settings → Homepage** when DB seeded; otherwise defaults |
| Services overview | Database or static fallback |
| Featured services | Database or static fallback |
| Featured experts | **Staff** marked as featured in **Admin → Staff** |
| About snippet | Static copy |
| Bridal highlight | Static copy with link to `/bridal` |
| Gallery preview | Database or static fallback |
| Testimonials | Static copy in code |
| Social strip | Static links from site config |
| Footer CTA | Static copy |

### 3.4 Site-wide features (every page)

These appear across the site without being separate pages:

- **Main navigation** — Services mega-menu, Bridal, Gallery, About, Reviews, Book CTA
- **Sticky mobile bar** — quick phone and book links on small screens
- **WhatsApp floating button** — opens WhatsApp chat
- **Phone links** — tap-to-call on mobile
- **Footer** — address, hours summary, social links, legal links

> **Note:** Header, footer, WhatsApp button, and some chrome still read from code (`src/data/site.ts`). Contact page details and homepage hero use **Admin → Settings** when the database is set up. See [§8 What you can edit](#8-what-you-can-edit-vs-what-stays-in-code).

### 3.5 How to test the public website

**Desktop**

1. Open the homepage at `/`.
2. Click through each main nav item: Services, Bridal, Gallery, About, Reviews.
3. Open a service category, then a service detail page.
4. Confirm images load, text is readable, and Book / Contact buttons work.
5. Resize the browser to mobile width (or use phone) and repeat.

**Expected result:** All pages load without errors. Navigation works. Phone and WhatsApp links open the correct apps.

**Booking entry points**

1. Click **Book Appointment** in the header.
2. From a service detail page, use **Book this service** (pre-selects that service).
3. Use the sticky mobile bar **Book** button.

**Expected result:** Each path opens `/book-appointment` with the correct service pre-selected when applicable.

---

## 4. Lead capture and forms

All forms save to Supabase. If email (SMTP) is configured, the customer receives a confirmation (when they provide an email) and the salon owner receives an alert.

### 4.1 Summary table

| Form | Page | Stored in Supabase table |
|------|------|--------------------------|
| Booking | `/book-appointment` | `appointments` |
| Contact | `/contact` | `contact_submissions` |
| Bridal inquiry | `/bridal` (inquiry section) | `bridal_inquiries` |
| Service inquiry | Any service detail page | `service_inquiries` |

### 4.2 Booking wizard

**URL:** `/book-appointment`

**Steps:**

1. **Choose service** — pick from available treatments (or arrive with `?service=haircut` pre-selected).
2. **Date and time** — pick a date (today or future) and a time slot (10:00 AM – 7:00 PM).
3. **Your details** — name, phone, optional email, optional notes.

**Fields saved:**

| Field | Required |
|-------|----------|
| Service | Yes |
| Preferred date | Yes |
| Preferred time | Yes |
| Customer name | Yes |
| Customer phone | Yes (Indian format) |
| Customer email | No |
| Notes | No |

**On success:** Redirect to `/book-appointment/confirmation?id=...` with a thank-you message.

**How to test**

1. Go to `/book-appointment`.
2. Select any service (e.g. Haircut).
3. Click **Continue**, pick tomorrow’s date and **2:00 PM**.
4. Enter name `Test User`, phone `9876543210`, email `your-email@example.com`.
5. Submit the form.

**Expected result:**

- Confirmation page appears.
- New row in Supabase → **Table Editor** → `appointments`.
- If SMTP is set: confirmation email to customer; alert to `OWNER_NOTIFICATION_EMAIL`.
- Appointment appears in **Admin → Calendar** and **Admin → Leads**.

### 4.3 Contact form

**URL:** `/contact`

**Fields:**

| Field | Required |
|-------|----------|
| Name | Yes |
| Phone | Yes |
| Email | No |
| Service interest (hair / skin / makeup / spa / bridal / other) | Yes |
| Message | No |

**How to test**

1. Open `/contact`.
2. Fill all required fields with test data.
3. Submit.

**Expected result:**

- Success message on the page.
- Row in `contact_submissions` table.
- Emails sent if SMTP configured.
- Lead visible in **Admin → Leads**.

### 4.4 Bridal inquiry form

**URL:** `/bridal` — scroll to the inquiry section (or use `/bridal#inquiry`)

**Fields:**

| Field | Required |
|-------|----------|
| Name | Yes |
| Phone | Yes |
| Email | No |
| Wedding date | Yes (must be in the future) |
| Package interest (Essential / Signature / Luxe / Not sure) | Yes |
| Event type (wedding / engagement / reception / other) | Yes (defaults to wedding) |
| Message | No |

**How to test**

1. Open `/bridal` and scroll to the inquiry form.
2. Enter test details with a future wedding date.
3. Select a package and submit.

**Expected result:**

- Success message.
- Row in `bridal_inquiries`.
- Lead in **Admin → Leads** (type: bridal).

### 4.5 Service inquiry form

**URL:** Any service detail page, e.g. `/services/hair/keratin-treatment`

**Fields:**

| Field | Required |
|-------|----------|
| Name | Yes |
| Phone | Yes |
| Email | No |
| Preferred date | No |
| Message | Yes (at least 10 characters) |

**How to test**

1. Open `/services/hair/haircut`.
2. Scroll to the inquiry form.
3. Fill name, phone, and a short message (10+ characters).
4. Submit.

**Expected result:**

- Success message.
- Row in `service_inquiries` with the correct `service_slug`.
- Lead in **Admin → Leads**.

### 4.6 Form safety features

| Feature | What it does | How to verify (optional) |
|---------|--------------|--------------------------|
| Honeypot | Hidden field bots fill; submission is silently rejected | Not practical for manual testing — trust that spam bots are filtered |
| Rate limiting | Max 10 submissions per IP per minute | Submit the same form 11 times quickly → 11th returns an error |
| WhatsApp fallback | If database is not connected, user sees WhatsApp option instead of success | Only in misconfigured staging — not normal production |

---

## 5. Email notifications

Emails send when these environment variables are set: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, and `OWNER_NOTIFICATION_EMAIL`. See `.env.example`.

| Email | When | Recipient |
|-------|------|-----------|
| Customer confirmation | After successful form submit | Customer email (if provided) |
| Owner alert | After every new lead | `OWNER_NOTIFICATION_EMAIL` |

Email branding (salon name, phone, address in the footer) comes from **Admin → Settings** when the database is seeded.

**How to test**

1. Ensure SMTP variables are set (Gmail App Password recommended).
2. Submit the contact form with your real email address.
3. Check your inbox for the confirmation.
4. Check the owner inbox for the alert.

**Expected result:** Both emails arrive within a few minutes. Salon name and contact details match **Admin → Settings**.

**If forms work but no email:** SMTP is likely not configured. Leads are still saved in Supabase.

---

## 6. Admin portal

### 6.1 Signing in

| Step | Action |
|------|--------|
| 1 | Go to `/auth/login?next=/admin` |
| 2 | Sign in with **Email + password** (credentials from one-time `npm run db:seed-admin`) **or** use the **Magic link** tab |
| 3 | After login, you land on `/admin` |

`/admin/login` redirects to the sign-in page above.

**First-time admin setup (developer or agency)**

1. Run Supabase migrations `001` through `005` (see [LaunchChecklist §2.2](./LaunchChecklist.md#22-run-migrations)).
2. Set `ADMIN_EMAIL` and `ADMIN_INITIAL_PASSWORD` in `.env.local`.
3. Run `npm run db:seed-admin`.
4. Sign in at `/auth/login?next=/admin`.

### 6.2 Admin sections

The admin nav has eight sections:

| Section | URL | What you can do |
|---------|-----|-----------------|
| Dashboard | `/admin` | Lead counts, trends, breakdown by type and status |
| Leads | `/admin/leads` | View and filter all inquiries; update lead status |
| Customers | `/admin/customers` | Unified view grouped by phone/email |
| Services | `/admin/services` | Add, edit, activate/deactivate services and categories |
| Gallery | `/admin/gallery` | Upload images, set category and alt text, publish |
| Staff | `/admin/staff` | Team profiles, roles, featured flag, photos |
| Calendar | `/admin/calendar` | Month view of appointments; update status |
| Settings | `/admin/settings` | Business info, hours, social links, homepage hero, contact details |

### 6.3 Dashboard — how to test

1. Sign in to `/admin`.
2. Review the summary cards (total leads, customers, etc.).
3. Check charts for leads by type, status, and monthly trends.

**Expected result:** Numbers reflect real or seeded data. Charts render without errors. Links to **Leads** work.

### 6.4 Leads — how to test

1. Submit a test contact form (see [§4.3](#43-contact-form)).
2. Open **Admin → Leads**.
3. Find the new lead in the list.
4. Change its status (e.g. New → Contacted).
5. Refresh the page.

**Expected result:** Lead appears with correct name, phone, and type. Status change persists after refresh.

### 6.5 Customers — how to test

1. Submit two forms with the **same phone number** (e.g. booking + contact).
2. Open **Admin → Customers**.
3. Click the customer row for that phone number.

**Expected result:** Detail page shows history from both lead types.

### 6.6 Services — how to test

1. Open **Admin → Services**.
2. Click **Add service** or edit an existing one.
3. Change the display name or price and save.
4. Wait up to 60 seconds, then open the matching public URL (e.g. `/services/hair/haircut`).

**Expected result:** Public page shows updated name/price. Inactive services are hidden from the public site.

**Create flow**

1. **Admin → Services → Add service**
2. Fill name, slug, category, price, duration, description, image.
3. Set **Active** to on and save.
4. Confirm it appears on `/services` and the category page.

### 6.7 Gallery — how to test

1. Open **Admin → Gallery → Add image**.
2. Upload an image, set category (hair / makeup / bridal / interior), alt text, and publish.
3. Open `/gallery` and the category page (e.g. `/gallery/hair`).

**Expected result:** New image appears in the grid with correct alt text.

### 6.8 Staff — how to test

1. Open **Admin → Staff → Add staff member**.
2. Enter name, role/title, bio, upload photo, enable **Featured** for homepage.
3. Save.
4. Check `/about` and homepage **Featured Experts** section.

**Expected result:** Staff member appears on About. Featured staff appear on the homepage.

### 6.9 Calendar — how to test

1. Submit a test booking (see [§4.2](#42-booking-wizard)).
2. Open **Admin → Calendar**.
3. Navigate to the booked date.
4. Click the appointment and change status (e.g. pending → confirmed).

**Expected result:** Appointment shows on the correct date. Status update saves and persists.

### 6.10 Settings — how to test

Settings are grouped in tabs: **Business**, **Hours**, **Social**, **Homepage**, **Contact**.

| Tab | What to change | Where to verify |
|-----|----------------|-----------------|
| Business | Salon name, phone, address | Contact page, email footers |
| Hours | Opening hours per day | Contact page |
| Social | Instagram, Facebook, WhatsApp | Contact page (where wired) |
| Homepage | Hero title, subtitle, CTA text | Homepage hero |
| Contact | Contact email, booking email, WhatsApp | Contact page, emails |

**How to test**

1. Open **Admin → Settings → Homepage**.
2. Change the hero title to `TEST HERO TITLE` and save.
3. Open `/` in a new tab (hard refresh if needed).
4. Revert the title after testing.

**Expected result:** Homepage hero shows the new title within about 60 seconds.

### 6.11 Auth and security — how to test

| Check | Steps | Expected |
|-------|-------|----------|
| Login | Sign in at `/auth/login?next=/admin` | Lands on dashboard |
| Magic link | Use Magic link tab with your email | Email received; callback opens `/admin` |
| Session | Refresh `/admin` while logged in | Stays signed in |
| Logout | Click Sign out in admin header | Redirected to login; `/admin` blocked |
| Unauthenticated API | Open `/api/admin/services` in a private window | 401 Unauthorized |

---

## 7. Authentication and roles

One sign-in page (`/auth/login`) serves all roles. Access is determined by the `profiles` table in Supabase.

| Role | Portal | Status |
|------|--------|--------|
| `admin` | `/admin` | **Live** — full CMS and leads |
| `staff` | `/staff` | Placeholder — login works; features coming later |
| `customer` | `/account` | Placeholder — login works; features coming later |

Only users with `profiles.role = admin` can access the admin portal and admin APIs.

---

## 8. What you can edit vs what stays in code

| Editable in Admin | Still in code (developer edit) |
|-------------------|--------------------------------|
| Services (names, prices, descriptions, images) | Main navigation labels |
| Gallery images and categories | Footer layout and some static links |
| Staff profiles and featured flag | WhatsApp FAB number (until migrated) |
| Business settings (phone, hours, hero, social, emails) | Testimonials on `/reviews` |
| Lead status in admin | Legal page baseline text |
| | Default imagery until client photos uploaded |

**Planned improvement:** Move header, footer, and WhatsApp FAB to **Admin → Settings** (see [LaunchChecklist §12](./LaunchChecklist.md#12-post-launch-backlog)).

---

## 9. SEO and discoverability

| Feature | URL / location | Purpose |
|---------|----------------|---------|
| Sitemap | `/sitemap.xml` | Lists all public pages for Google |
| Robots | `/robots.txt` | Crawler rules + sitemap link |
| JSON-LD schema | Homepage, contact, bridal | Rich results in search (salon info, FAQ) |
| Open Graph images | `/og?title=...` | Social share previews |
| Booking confirmation | `/book-appointment/confirmation` | Marked `noindex` — not shown in search |

**How to test (basic)**

1. Open `https://your-domain.com/sitemap.xml` — confirm URLs use your live domain.
2. Open `https://your-domain.com/robots.txt` — confirm sitemap line is present.
3. On `/`, view page source — search for `BeautySalon` JSON-LD.
4. On `/bridal`, view page source — search for `FAQPage` JSON-LD.

For Search Console setup and ongoing SEO, see [LaunchChecklist §6](./LaunchChecklist.md#6-google-search-console) and [SEO.md](./SEO.md).

---

## 10. Known limitations and roadmap

Not blocking launch — planned for future versions:

- **Staff portal** (`/staff`) — calendar and limited lead access
- **Customer portal** (`/account`) — booking history and profile
- **Header/footer migration** — fully CMS-driven site chrome
- **Analytics** — GA4/GTM env vars exist but tracking snippet not wired yet
- **Photography** — placeholder images until client assets uploaded ([ImageRequirements.md](./ImageRequirements.md))
- **Cookie consent** — not implemented
- **Automated E2E tests** — manual testing per this guide for now
- **Staff scheduling** — availability engine not built

Full backlog: [LaunchChecklist §12](./LaunchChecklist.md#12-post-launch-backlog).

---

## 11. Troubleshooting

### Form shows success but no email arrives

- Check SMTP variables in hosting dashboard (see `.env.example`).
- For Gmail, use an **App Password**, not your regular password.
- Confirm `OWNER_NOTIFICATION_EMAIL` is correct.
- Leads are still saved — check Supabase Table Editor.

### Admin login does not work

- Confirm `NEXT_PUBLIC_SUPABASE_ANON_KEY` is set in environment variables.
- Run `npm run db:seed-admin` once to create the admin user.
- In Supabase Dashboard → **Authentication → URL Configuration**, add your site URL and `/auth/callback` to redirect URLs.
- Use `/auth/login?next=/admin` (not the old password-only flow).

### CMS changes not visible on the website

- Public pages cache for up to **60 seconds**. Wait a minute and hard-refresh (Ctrl+Shift+R).
- Confirm the service/gallery item is marked **Active**.
- Confirm migrations `003` and `004` were applied and `npm run db:seed` was run.

### Forms return an error or show WhatsApp fallback

- Supabase is not connected. Set `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
- On production, set `ALLOWED_ORIGINS` to include your domain.

### Calendar is empty after booking

- Confirm the booking form returned a confirmation page (not WhatsApp fallback).
- Check `appointments` table in Supabase.
- Refresh **Admin → Calendar** and navigate to the booked month.

---

## 12. Related documentation

| Document | Purpose |
|----------|---------|
| [README.md](../README.md) | Developer install, scripts, stack |
| [LaunchChecklist.md](./LaunchChecklist.md) | Production deployment and pre-launch tests |
| [ClientRequirements.md](./ClientRequirements.md) | Original project requirements |
| [ImageRequirements.md](./ImageRequirements.md) | Photography brief for production |
| [SEO.md](./SEO.md) | SEO architecture detail |
| [ProductionAudit.md](./ProductionAudit.md) | Technical audit log |
| [.env.example](../.env.example) | Environment variable template |

---

*Last updated: June 2026 — covers public site, CMS admin, Supabase Auth, and email notifications.*

# Luxe Studio Salon & Spa — Sitemap & Information Architecture

**Document Owner:** UX Architecture  
**Version:** 1.0  
**Source:** [ClientRequirements.md](./ClientRequirements.md)  
**Last Updated:** June 2026

---

## 1. Purpose

This document defines the complete page hierarchy, navigation patterns, footer structure, URL conventions, and internal linking strategy for the Luxe Studio Salon & Spa website. It is designed to support:

- Premium brand perception
- Appointment bookings and bridal inquiries (primary conversions)
- Mobile-first Instagram traffic
- Basic SEO and discoverability

---

## 2. Site Map Overview

```
luxe-studio.com/
│
├── /                                    Home
├── /about                               About Us
│
├── /services                            Services Hub
│   ├── /services/hair                   Hair Category
│   │   ├── /services/hair/haircut
│   │   ├── /services/hair/styling
│   │   ├── /services/hair/coloring
│   │   ├── /services/hair/hair-spa
│   │   └── /services/hair/keratin-treatment
│   ├── /services/skin                   Skin Category
│   │   ├── /services/skin/facial
│   │   ├── /services/skin/cleanup
│   │   └── /services/skin/detan
│   ├── /services/makeup                 Makeup Category
│   │   ├── /services/makeup/party-makeup
│   │   ├── /services/makeup/engagement-makeup
│   │   └── /services/makeup/bridal-makeup
│   └── /services/spa                    Spa Category
│       ├── /services/spa/head-spa
│       └── /services/spa/body-spa
│
├── /bridal                              Bridal Studio ★ Priority
│
├── /gallery                             Gallery Hub
│   ├── /gallery/hair
│   ├── /gallery/makeup
│   ├── /gallery/bridal
│   └── /gallery/interior
│
├── /reviews                             Reviews & Testimonials
├── /contact                             Contact
├── /book-appointment                    Appointment Booking Flow
│
└── /legal                               Legal & Trust (footer-only)
    ├── /legal/privacy-policy
    └── /legal/terms-of-service
```

**Total indexable pages:** 32 (7 primary + 17 service detail + 4 gallery category + 2 legal + 2 conversion/support)

---

## 3. Complete Page Hierarchy

### 3.1 Tier 1 — Primary Pages (Global Navigation)

| Page | URL | Priority | Primary Goal |
|------|-----|----------|--------------|
| Home | `/` | P0 | Brand impression, route to booking & bridal |
| Services | `/services` | P0 | Service discovery, pre-qualify intent |
| Bridal Studio | `/bridal` | P0 ★ | Bridal inquiries (highest business value) |
| Gallery | `/gallery` | P1 | Visual proof, portfolio trust |
| About Us | `/about` | P1 | Credibility, team, certifications |
| Reviews | `/reviews` | P1 | Social proof, Google ratings |
| Contact | `/contact` | P1 | Location, hours, direct outreach |
| Book Appointment | `/book-appointment` | P0 | Primary conversion |

### 3.2 Tier 2 — Service Category Pages

Parent: `/services`

| Category | URL | Services Listed |
|----------|-----|-----------------|
| Hair | `/services/hair` | Haircut, Styling, Coloring, Hair Spa, Keratin Treatment |
| Skin | `/services/skin` | Facial, Cleanup, Detan |
| Makeup | `/services/makeup` | Party Makeup, Engagement Makeup, Bridal Makeup |
| Spa | `/services/spa` | Head Spa, Body Spa |

Each category page includes: category hero, service cards (description, duration, benefits, starting price), category CTA to book, and cross-links to related gallery and bridal content.

### 3.3 Tier 3 — Individual Service Detail Pages

Each service detail page includes: full description, duration, benefits, starting price, related services, gallery preview, testimonials filter, and a **Book This Service** CTA (deep-links to `/book-appointment` with service pre-selected).

#### Hair (`/services/hair/`)

| Service | URL |
|---------|-----|
| Haircut | `/services/hair/haircut` |
| Styling | `/services/hair/styling` |
| Coloring | `/services/hair/coloring` |
| Hair Spa | `/services/hair/hair-spa` |
| Keratin Treatment | `/services/hair/keratin-treatment` |

#### Skin (`/services/skin/`)

| Service | URL |
|---------|-----|
| Facial | `/services/skin/facial` |
| Cleanup | `/services/skin/cleanup` |
| Detan | `/services/skin/detan` |

#### Makeup (`/services/makeup/`)

| Service | URL |
|---------|-----|
| Party Makeup | `/services/makeup/party-makeup` |
| Engagement Makeup | `/services/makeup/engagement-makeup` |
| Bridal Makeup | `/services/makeup/bridal-makeup` |

#### Spa (`/services/spa/`)

| Service | URL |
|---------|-----|
| Head Spa | `/services/spa/head-spa` |
| Body Spa | `/services/spa/body-spa` |

### 3.4 Tier 2 — Gallery Category Views

Parent: `/gallery` (default: all categories, filterable)

| Category | URL | Content Type |
|----------|-----|--------------|
| Hair | `/gallery/hair` | Hair transformations, color, cuts |
| Makeup | `/gallery/makeup` | Party, engagement looks |
| Bridal | `/gallery/bridal` | Bridal transformations, before/after |
| Interior | `/gallery/interior` | Salon environment, ambiance |

Gallery category pages may be implemented as filter states on `/gallery` with canonical URLs per category for SEO.

### 3.5 Tier 2 — Bridal Studio (Dedicated Experience)

| Section (on-page anchors) | Anchor | Notes |
|---------------------------|--------|-------|
| Bridal Packages | `#packages` | Tiered package cards with pricing |
| Portfolio Gallery | `#portfolio` | Curated bridal work |
| Before & After | `#before-after` | Transformation proof |
| FAQs | `#faqs` | Reduce inquiry friction |
| Bridal Inquiry Form | `#inquiry` | Primary conversion on this page |

URL: `/bridal` (single high-value landing page; no sub-routes required at launch).

### 3.6 Tier 3 — Booking Flow (Functional, Limited Indexing)

| Step | URL Pattern | Indexable |
|------|-------------|-----------|
| Entry / Service Selection | `/book-appointment` | Yes |
| Date & Time Selection | `/book-appointment?step=datetime` | No (noindex) |
| Confirmation | `/book-appointment/confirmation` | No (noindex) |

Pre-selection via query param: `/book-appointment?service=bridal-makeup`

### 3.7 Tier 3 — Legal & Trust (Footer Only)

| Page | URL |
|------|-----|
| Privacy Policy | `/legal/privacy-policy` |
| Terms of Service | `/legal/terms-of-service` |

---

## 4. Navigation Structure

### 4.1 Desktop — Primary Header

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  [Logo → Home]    Services ▾    Bridal Studio    Gallery    About    Reviews │
│                                                          [Book Appointment] │
└─────────────────────────────────────────────────────────────────────────────┘
```

| Element | Behavior |
|---------|----------|
| Logo | Links to `/` |
| Services | Mega-menu dropdown (see 4.3) |
| Bridal Studio | Direct link to `/bridal` — visually emphasized (gold accent or badge) |
| Gallery | Direct link to `/gallery` |
| About | Direct link to `/about` |
| Reviews | Direct link to `/reviews` |
| Book Appointment | Primary CTA button → `/book-appointment` |

**Contact** is intentionally omitted from the primary nav to reduce clutter; it lives in the footer and is reachable via the floating WhatsApp button and booking flow.

### 4.2 Mobile — Header & Drawer

```
┌──────────────────────────────┐
│  [Logo]          [☰ Menu]  │
└──────────────────────────────┘

Drawer (thumb-friendly, max 6 taps to any page):
  ├── Home
  ├── Services          → expands to 4 categories
  ├── Bridal Studio     ★ highlighted
  ├── Gallery
  ├── About Us
  ├── Reviews
  ├── Contact
  └── [Book Appointment]  ← sticky CTA at drawer bottom
```

**Mobile-specific rules:**

- Sticky bottom bar: **Book** + **WhatsApp** (always visible after first scroll)
- Services expand inline (accordion), not a separate mega-menu
- Bridal Studio appears in top third of drawer list

### 4.3 Services Mega-Menu (Desktop)

```
Services
├── Hair          → /services/hair
│   └── Quick links: Haircut · Coloring · Keratin
├── Skin          → /services/skin
│   └── Quick links: Facial · Cleanup · Detan
├── Makeup        → /services/makeup
│   └── Quick links: Party · Engagement · Bridal Makeup
├── Spa           → /services/spa
│   └── Quick links: Head Spa · Body Spa
└── View All Services → /services
```

Each quick link goes to the individual service detail page. Category title links to the category hub.

### 4.4 In-Page Section Navigation (Home Only)

Homepage uses scroll-linked section anchors for long-page UX. These are **not** separate routes:

| Section | Anchor | Linked From |
|---------|--------|-------------|
| Services Overview | `#services` | Hero secondary CTA, nav on scroll (optional) |
| About Preview | `#about` | Footer quick link |
| Why Choose Us | `#why-us` | — |
| Bridal Highlight | `#bridal` | Hero "Bridal Consultation" button → `/bridal` preferred |
| Gallery Preview | `#gallery` | Nav on scroll |
| Testimonials | `#testimonials` | — |
| Instagram Feed | `#instagram` | — |
| Book CTA | `#book` | Sticky mobile CTA |

**Rule:** Conversion CTAs on Home should route to dedicated pages (`/book-appointment`, `/bridal`), not anchors, to preserve analytics clarity.

### 4.5 Breadcrumb Pattern

All pages below Tier 1 display breadcrumbs:

```
Home › Services › Hair › Haircut
Home › Gallery › Bridal
Home › Bridal Studio
```

Breadcrumbs are visible on desktop and collapsible on mobile (show parent only: `‹ Hair`).

### 4.6 Persistent Global Elements

| Element | Placement | Actions |
|---------|-----------|---------|
| WhatsApp floating button | Bottom-right (mobile: bottom-left to avoid CTA clash) | Book Appointment · Bridal Inquiry · General Questions |
| Book Appointment CTA | Header (desktop), sticky bar (mobile) | → `/book-appointment` |
| Back to top | Appears after 2 viewport scrolls | Smooth scroll to top |

---

## 5. Footer Structure

### 5.1 Footer Layout (4-Column Desktop / Stacked Mobile)

```
┌──────────────────┬──────────────────┬──────────────────┬──────────────────┐
│ BRAND            │ EXPLORE          │ SERVICES         │ GET IN TOUCH     │
│                  │                  │                  │                  │
│ Logo + tagline   │ Home             │ Hair             │ Address          │
│ Short brand      │ About Us         │ Skin             │ Phone (tel:)     │
│ statement        │ Bridal Studio ★  │ Makeup           │ Email (mailto:)  │
│                  │ Gallery          │ Spa              │ Business Hours   │
│ Social icons:    │ Reviews          │ Book Appointment │ [WhatsApp]       │
│ Instagram        │ Contact          │                  │ [Google Maps →]  │
│ Facebook         │                  │                  │                  │
│ Google Business  │                  │                  │                  │
└──────────────────┴──────────────────┴──────────────────┴──────────────────┘

─────────────────────────────────────────────────────────────────────────────
© 2026 Luxe Studio Salon & Spa  ·  Privacy Policy  ·  Terms of Service
```

### 5.2 Footer Link Map

| Column | Links |
|--------|-------|
| **Brand** | Logo → `/`, Instagram, Facebook, Google Business Profile (external) |
| **Explore** | Home, About Us, Bridal Studio, Gallery, Reviews, Contact |
| **Services** | Hair → `/services/hair`, Skin → `/services/skin`, Makeup → `/services/makeup`, Spa → `/services/spa`, Book Appointment → `/book-appointment` |
| **Get in Touch** | Address (links to `/contact#map`), Phone, Email, Hours, WhatsApp deep link, Google Maps (external) |

### 5.3 Footer CTA Band (Above Footer Columns)

Full-width band on key pages (Home, Services, Gallery, About):

> **Ready for your next transformation?**  
> [Book Appointment]  [Bridal Consultation]

### 5.4 Footer SEO Notes

- NAP (Name, Address, Phone) must be consistent with Google Business Profile
- Business hours use `OpeningHoursSpecification` schema
- All footer links are crawlable `<a href>` elements (no JavaScript-only navigation)

---

## 6. SEO-Friendly URL Conventions

### 6.1 URL Rules

| Rule | Example |
|------|---------|
| Lowercase only | `/services/hair` not `/Services/Hair` |
| Hyphen-separated words | `/services/hair/keratin-treatment` |
| No trailing slashes (canonical) | `/about` not `/about/` |
| No file extensions | `/contact` not `/contact.html` |
| Max depth: 3 levels | `/services/hair/haircut` ✓ |
| No dates or IDs in URLs | `/gallery/bridal` not `/gallery/item/2847` |
| Query params for state only | `?service=`, `?step=` — not for primary content |

### 6.2 Canonical URL Map

| Page | Canonical URL | Meta Title Pattern |
|------|---------------|-------------------|
| Home | `/` | Luxe Studio Salon & Spa \| Premium Beauty & Bridal Services in [City] |
| About | `/about` | About Us \| Luxe Studio Salon & Spa |
| Services Hub | `/services` | Salon Services \| Hair, Skin, Makeup & Spa \| Luxe Studio |
| Hair Category | `/services/hair` | Hair Services \| Cuts, Color & Treatments \| Luxe Studio |
| Service Detail | `/services/{cat}/{service}` | {Service Name} \| {Category} \| Luxe Studio Salon & Spa |
| Bridal Studio | `/bridal` | Bridal Makeup & Packages \| Luxe Studio Bridal Studio |
| Gallery | `/gallery` | Salon Gallery \| Hair, Makeup & Bridal Portfolio \| Luxe Studio |
| Gallery Category | `/gallery/{category}` | {Category} Gallery \| Luxe Studio Salon & Spa |
| Reviews | `/reviews` | Client Reviews & Testimonials \| Luxe Studio Salon & Spa |
| Contact | `/contact` | Contact & Location \| Luxe Studio Salon & Spa |
| Book Appointment | `/book-appointment` | Book an Appointment \| Luxe Studio Salon & Spa |

### 6.3 Redirects & Aliases

| Alias (301 redirect) | Canonical |
|---------------------|-----------|
| `/book` | `/book-appointment` |
| `/appointments` | `/book-appointment` |
| `/bridal-studio` | `/bridal` |
| `/bridal-packages` | `/bridal#packages` |
| `/testimonials` | `/reviews` |
| `/portfolio` | `/gallery` |
| `/services/haircut` | `/services/hair/haircut` |

### 6.4 Structured Data by Page Type

| Page | Schema Types |
|------|--------------|
| Home | `LocalBusiness`, `BeautySalon`, `WebSite` |
| About | `Organization`, `Person` (founder) |
| Service Detail | `Service`, `Offer` (starting price) |
| Bridal Studio | `Service`, `FAQPage` |
| Reviews | `AggregateRating`, `Review` |
| Contact | `LocalBusiness`, `GeoCoordinates` |
| Gallery | `ImageGallery` |
| All pages | `BreadcrumbList` |

### 6.5 XML Sitemap Priority

| URL Group | Priority | Changefreq |
|-----------|----------|------------|
| `/`, `/bridal`, `/book-appointment` | 1.0 | weekly |
| `/services`, category pages | 0.9 | monthly |
| Service detail pages | 0.8 | monthly |
| `/gallery`, `/reviews`, `/about`, `/contact` | 0.7 | monthly |
| Gallery categories | 0.6 | monthly |
| Legal pages | 0.3 | yearly |
| Booking confirmation steps | Excluded | — |

---

## 7. Internal Linking Strategy

### 7.1 Linking Principles

1. **Conversion paths first** — Every service and gallery page must link to `/book-appointment` and, where relevant, `/bridal`.
2. **Hub-and-spoke** — Category pages link down to detail pages; detail pages link up to category and across to related services.
3. **Bridal as priority funnel** — Makeup and gallery bridal content always cross-link to `/bridal`.
4. **Trust reinforcement** — Service pages link to `/reviews` and relevant `/gallery/{category}` slices.
5. **Crawl depth ≤ 3 clicks** — Any page reachable from Home within 3 clicks.

### 7.2 Page-Level Link Matrix

| Source Page | Must Link To |
|-------------|--------------|
| **Home** | All 4 service categories, `/bridal`, `/gallery` (preview), `/reviews` (testimonials), `/book-appointment`, `/about` (teaser) |
| **About** | `/services`, `/bridal`, `/reviews`, `/book-appointment`, team → relevant gallery |
| **Services Hub** | All 4 categories, `/book-appointment`, `/bridal` (makeup/bridal callout) |
| **Category Page** | All child services, sibling categories, `/gallery/{category}`, `/book-appointment` |
| **Service Detail** | Parent category, 2–3 related services, `/gallery/{category}`, `/reviews`, `/book-appointment?service={slug}` |
| **Bridal Studio** | `/services/makeup/bridal-makeup`, `/gallery/bridal`, `/reviews`, `/book-appointment`, `/contact` |
| **Gallery** | Category filters, `/bridal`, `/book-appointment`, service pages matching visible work |
| **Reviews** | `/book-appointment`, `/bridal`, top-reviewed services |
| **Contact** | `/book-appointment`, `/bridal`, `/services`, Google Maps (external) |

### 7.3 Contextual Content Blocks (Reusable Modules)

These modules create consistent internal links and should appear on multiple page types:

| Module | Appears On | Links |
|--------|------------|-------|
| **Bridal Spotlight** | Home, Makeup category, Bridal gallery, Reviews | → `/bridal#inquiry` |
| **Related Services** | All service detail pages | → 2–3 sibling/complementary services |
| **Gallery Strip** | Service detail, category, About | → `/gallery/{category}` |
| **Testimonial Card** | Service detail, Bridal, Home | → `/reviews` |
| **Book CTA Banner** | All pages except booking flow | → `/book-appointment` |
| **Why Choose Us** | Home, About, Services hub | → `/about#certifications` |

### 7.4 Anchor Text Guidelines

| Do | Don't |
|----|-------|
| "Book a bridal consultation" | "Click here" |
| "Explore our hair coloring services" | "Services" (generic, repeated) |
| "See bridal transformations" | "Gallery" (standalone without context) |
| "Read client reviews" | "Reviews page" |

Use descriptive, keyword-natural anchor text. Vary phrasing across pages to avoid over-optimization.

### 7.5 Instagram → Site Entry Mapping

Instagram bio and story CTAs should use UTM-tagged deep links:

| Instagram Content | Deep Link |
|-------------------|-----------|
| Bio link (default) | `/?utm_source=instagram&utm_medium=bio` |
| Bridal posts | `/bridal?utm_source=instagram&utm_medium=post&utm_campaign=bridal` |
| Service highlights | `/services/{category}?utm_source=instagram&utm_medium=story` |
| Promotions / booking | `/book-appointment?utm_source=instagram&utm_medium=cta` |

### 7.6 Link Flow Diagram

```
                    ┌─────────────┐
                    │    HOME     │
                    └──────┬──────┘
           ┌───────────────┼───────────────┐
           ▼               ▼               ▼
    ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
    │  SERVICES   │ │   BRIDAL ★  │ │   GALLERY   │
    │    HUB      │ │   STUDIO    │ │             │
    └──────┬──────┘ └──────┬──────┘ └──────┬──────┘
           ▼               │               │
    ┌─────────────┐        │               │
    │  CATEGORY   │◄───────┴───────────────┘
    │   PAGES     │
    └──────┬──────┘
           ▼
    ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
    │  SERVICE    │────►│   REVIEWS   │     │   CONTACT   │
    │   DETAIL    │     └─────────────┘     └─────────────┘
    └──────┬──────┘
           ▼
    ┌─────────────┐
    │    BOOK     │  ← Primary conversion endpoint
    │ APPOINTMENT │
    └─────────────┘
```

---

## 8. Page Access & Indexing Summary

| Page | In XML Sitemap | In Primary Nav | In Footer | Index (robots) |
|------|----------------|----------------|-----------|----------------|
| Home | ✓ | ✓ | ✓ | index |
| About | ✓ | ✓ | ✓ | index |
| Services Hub | ✓ | ✓ (dropdown) | — | index |
| Service Categories (×4) | ✓ | ✓ (dropdown) | ✓ | index |
| Service Details (×13) | ✓ | ✓ (dropdown quick links) | — | index |
| Bridal Studio | ✓ | ✓ ★ | ✓ | index |
| Gallery | ✓ | ✓ | ✓ | index |
| Gallery Categories (×4) | ✓ | — | — | index |
| Reviews | ✓ | ✓ | ✓ | index |
| Contact | ✓ | Mobile drawer | ✓ | index |
| Book Appointment | ✓ | ✓ CTA | ✓ | index |
| Booking Steps | ✗ | — | — | noindex |
| Privacy / Terms | ✓ | — | ✓ | index |

---

## 9. Launch Checklist (IA & SEO)

- [ ] All 32 indexable URLs return 200 with unique title and meta description
- [ ] XML sitemap submitted to Google Search Console
- [ ] Canonical tags on all pages; redirects configured for aliases
- [ ] Breadcrumbs implemented with `BreadcrumbList` schema
- [ ] Bridal Studio reachable within 1 click from every page (header or footer)
- [ ] Book Appointment reachable within 1 click from every page
- [ ] Mobile drawer tested: max 6 taps to any service detail page
- [ ] NAP consistent across footer, Contact page, and Google Business Profile
- [ ] Internal link matrix validated (no orphan pages)
- [ ] `noindex` applied to booking confirmation and step URLs

---

## 10. Out of Scope (Phase 1)

The following are not part of the launch sitemap but may be added in future phases:

- Blog / beauty tips (`/blog`)
- Online payments or deposits
- Client login / appointment history
- Multi-location branching
- Gift cards or loyalty program pages
- Careers page

---

*This sitemap aligns with the Luxe Studio Salon & Spa requirements and should be used as the single source of truth for routing, navigation design, and SEO structure during design and development.*

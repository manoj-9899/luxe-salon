# Luxe Studio Salon & Spa — User Flows

**Document Owner:** UX Architecture  
**Version:** 1.0  
**Sources:** [ClientRequirements.md](./ClientRequirements.md) · [Sitemap.md](./Sitemap.md)  
**Last Updated:** June 2026

---

## 1. Purpose

This document defines detailed user journeys for the four highest-impact flows on the Luxe Studio website. Each flow includes entry points, step-by-step paths, decision branches, success and failure states, mobile considerations, and analytics tracking points.

These flows should guide UI design, interaction design, and development acceptance criteria.

---

## 2. Personas & Context

| Persona | Age | Goal | Device | Typical Entry |
|---------|-----|------|--------|---------------|
| **Priya** — Working Professional | 28–35 | Book a haircut or facial quickly between meetings | Mobile (Instagram) | Bio link, story swipe-up |
| **Ananya** — Bride-to-Be | 24–32 | Research bridal packages, compare portfolios, request consultation | Mobile + Desktop | Bridal post, Google search |
| **Rahul** — Groom / Event Attendee | 26–40 | Find grooming or party makeup services | Mobile | Google search, referral |
| **Meera** — Beauty Explorer | 22–28 | Browse services, compare prices, read reviews before committing | Mobile | Instagram feed, homepage |
| **Sunita** — Returning Client | 35–45 | Rebook a known service with minimal friction | Mobile | Direct URL, WhatsApp |

---

## 3. Global UX Principles (All Flows)

| Principle | Application |
|-----------|-------------|
| Mobile-first | All flows designed for one-thumb use; max 6 taps to conversion |
| Premium pacing | Generous whitespace, minimal steps visible at once, no aggressive pop-ups |
| Trust before ask | Show price, duration, and social proof before requesting personal details |
| Persistent escape hatches | WhatsApp button and phone link available on every step |
| Progress clarity | Multi-step flows show step indicator (e.g. 1 of 3) |
| No dead ends | Every error state offers a recovery action |

**Persistent elements across all flows:**

- Floating WhatsApp button (Book · Bridal Inquiry · General Questions)
- Sticky mobile bar: Book + WhatsApp (after first scroll)
- Header Book Appointment CTA (desktop)

---

## 4. Flow 1 — Appointment Booking

### 4.1 Flow Summary

| Attribute | Detail |
|-----------|--------|
| **Primary goal** | Submit an appointment request with service, date, time, and contact details |
| **Success metric** | Completed booking request → admin receives email + WhatsApp notification |
| **Target completion time** | ≤ 90 seconds (returning user with pre-selected service) · ≤ 3 minutes (cold start) |
| **Canonical URL** | `/book-appointment` |

### 4.2 Entry Points

| Entry Point | URL / Action | Pre-filled State |
|-------------|--------------|------------------|
| Header CTA (all pages) | `/book-appointment` | None |
| Home hero — "Book Appointment" | `/book-appointment` | None |
| Home final CTA section | `/book-appointment` | None |
| Sticky mobile bar — Book | `/book-appointment` | None |
| Service detail — "Book This Service" | `/book-appointment?service={slug}` | Service pre-selected |
| Footer — Book Appointment | `/book-appointment` | None |
| WhatsApp quick action — Book Appointment | Opens WhatsApp with pre-filled message OR `/book-appointment` | User choice |
| Reviews page CTA | `/book-appointment` | None |
| Instagram CTA link | `/book-appointment?utm_source=instagram&utm_medium=cta` | UTM tracked |

### 4.3 Primary Happy Path

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   ENTRY     │───►│  STEP 1     │───►│  STEP 2     │───►│  STEP 3     │───►│  SUCCESS    │
│  (any page) │    │  Service    │    │  Date/Time  │    │  Details    │    │  Confirm    │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
```

#### Step 0 — Entry

**User action:** Taps "Book Appointment" from any entry point.

**System response:**
- Navigate to `/book-appointment`
- If `?service={slug}` present, skip to Step 1 with service highlighted and selected
- Display progress indicator: **Step 1 of 3 — Choose Your Service**
- Page loads in < 3 seconds on mobile

---

#### Step 1 — Select Service

**Screen content:**
- Category tabs or grouped list: Hair · Skin · Makeup · Spa
- Each service card shows: name, duration, starting price
- Selected service expands to show brief description + benefits
- "Continue" button (disabled until service selected)

**User action:** Selects one service → taps **Continue**

**Validation:**
- Service selection required
- If user arrived with pre-selected service, show confirmation chip: "Haircut — 45 min · from ₹___" with option to change

**Alternate paths:**

| Branch | Trigger | Result |
|--------|---------|--------|
| A1 — Undecided | Taps "Not sure? Browse services" | → `/services` (returns via back or CTA) |
| A2 — Bridal intent | Selects Bridal Makeup | Show inline prompt: "For full bridal packages, visit our Bridal Studio" with link to `/bridal` — user can continue booking or redirect |
| A3 — WhatsApp exit | Taps WhatsApp → Book Appointment | Opens WhatsApp with: "Hi, I'd like to book an appointment at Luxe Studio." |

**Analytics event:** `booking_step_1_service_selected` · `{ service_slug, entry_point }`

---

#### Step 2 — Select Date & Time

**URL:** `/book-appointment?step=datetime` (noindex)

**Screen content:**
- Calendar picker (current month + 2 months ahead)
- Unavailable dates greyed out (salon closed days)
- Time slots appear after date selection (business hours aligned with Contact page)
- Selected service summary pinned at top
- Progress indicator: **Step 2 of 3 — Pick Date & Time**

**User action:** Selects date → selects available time slot → taps **Continue**

**Validation:**
- Date must be today or future, within bookable window
- Time slot required
- If no slots available on selected date, show: "No slots available. Try another date." with calendar still visible

**Alternate paths:**

| Branch | Trigger | Result |
|--------|---------|--------|
| B1 — Back | Taps Back / step indicator Step 1 | Returns to service selection, preserves selection |
| B2 — Urgent booking | Taps "Need something sooner?" | WhatsApp quick action with pre-filled date preference message |
| B3 — Slot taken (edge) | Selected slot becomes unavailable on submit | Refresh slots, toast: "That time was just booked. Please choose another." |

**Analytics event:** `booking_step_2_datetime_selected` · `{ service_slug, date, time_slot }`

---

#### Step 3 — Contact Details & Submit

**Screen content:**
- Summary card: Service · Date · Time · Duration · Starting price
- Form fields:
  - Name (required)
  - Phone (required, 10-digit validation)
  - Email (optional but encouraged)
  - Notes / special requests (optional textarea)
- Privacy note: "We'll confirm your appointment via phone or WhatsApp."
- **Submit Request** button (primary, full-width on mobile)

**User action:** Fills form → taps **Submit Request**

**Validation:**
- Name: min 2 characters
- Phone: valid Indian mobile format
- Email: valid format if provided
- Inline field errors; form does not clear on error

**On submit:**
1. Show loading state on button ("Submitting…")
2. Send booking request to backend
3. Trigger admin email notification
4. Trigger admin WhatsApp notification
5. Redirect to confirmation

**Analytics event:** `booking_step_3_submitted` · `{ service_slug, date, time_slot, has_email }`

---

#### Step 4 — Confirmation (Success)

**URL:** `/book-appointment/confirmation` (noindex)

**Screen content:**
- Success icon + headline: "Your Appointment Request Is Received"
- Summary: Service · Date · Time
- Expectation setting: "Our team will confirm within 2 hours during business hours."
- Business hours reminder
- Actions:
  - **Add to Calendar** (optional .ics download)
  - **Chat on WhatsApp** (pre-filled confirmation message)
  - **Explore More Services** → `/services`
  - **Back to Home** → `/`

**Admin side (out of user view):**
- Email to salon admin with all booking details
- WhatsApp notification to salon admin with same details

**Analytics event:** `booking_completed` · `{ service_slug, entry_point, device }`

---

### 4.4 Error & Edge Cases

| Scenario | User sees | Recovery |
|----------|-----------|----------|
| Network failure on submit | "Something went wrong. Please try again." | Retry button; WhatsApp fallback link |
| Form timeout (session) | "Your session expired." | Restart from Step 1, preserve service if possible |
| Salon closed on selected day | Date greyed out in calendar | Select another date |
| User abandons mid-flow | — | Retargeting via Instagram; no exit-intent pop-up (premium brand) |

### 4.5 Mobile-Specific Notes

- Calendar uses native-feeling touch targets (min 44×44px)
- Time slots in horizontal scroll or 2-column grid
- Keyboard pushes form up; phone field triggers numeric keypad
- Submit button sticky above keyboard on Step 3
- Max 3 screen heights total across all steps

### 4.6 Flow Diagram

```mermaid
flowchart TD
    A[Any Page — Book CTA] --> B{Service pre-selected?}
    B -->|Yes| C[Step 1: Confirm Service]
    B -->|No| D[Step 1: Select Service]
    C --> E[Step 2: Date & Time]
    D --> E
    D -->|Browse services| F[/services]
    F --> D
    D -->|Bridal Makeup selected| G{Continue or Bridal Studio?}
    G -->|Bridal Studio| H[/bridal]
    G -->|Continue| E
    E --> I[Step 3: Contact Form]
    E -->|Need sooner| J[WhatsApp]
    I --> K{Submit OK?}
    K -->|Yes| L[Confirmation Page]
    K -->|No| I
    L --> M[WhatsApp / Home / Services]
```

---

## 5. Flow 2 — Bridal Inquiry

### 5.1 Flow Summary

| Attribute | Detail |
|-----------|--------|
| **Primary goal** | Capture high-intent bridal lead with event details for personalized follow-up |
| **Success metric** | Submitted bridal inquiry form → admin receives email + WhatsApp notification |
| **Target completion time** | ≤ 5 minutes (includes portfolio browsing) |
| **Canonical URL** | `/bridal` |

This is the **highest business-value flow**. Users typically research extensively before inquiring.

### 5.2 Entry Points

| Entry Point | URL / Action | Context |
|-------------|--------------|---------|
| Header — Bridal Studio ★ | `/bridal` | Direct intent |
| Home hero — "Bridal Consultation" | `/bridal` | High intent from landing |
| Home — Featured Bridal section | `/bridal` or `/bridal#packages` | Mid-funnel |
| Footer — Bridal Studio | `/bridal` | Late-funnel |
| Service detail — Bridal Makeup | `/bridal` via cross-link | Service-to-package upsell |
| Gallery — Bridal category | `/gallery/bridal` → CTA to `/bridal` | Visual proof → inquiry |
| WhatsApp — Bridal Inquiry | WhatsApp deep link | Off-site conversion |
| Instagram bridal post | `/bridal?utm_source=instagram&utm_medium=post&utm_campaign=bridal` | Primary social funnel |
| Google search | `/bridal` (SEO landing) | Organic discovery |

### 5.3 Primary Happy Path

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   ENTRY     │───►│  RESEARCH   │───►│  EVALUATE   │───►│  INQUIRE    │───►│  SUCCESS    │
│  /bridal    │    │  Packages   │    │  Portfolio  │    │  Form       │    │  Confirm    │
│             │    │  + FAQs     │    │  + Reviews  │    │  #inquiry   │    │             │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
```

#### Phase 1 — Landing & Orientation

**User arrives at** `/bridal`

**Screen content (top to bottom):**
1. Hero — luxury bridal imagery, headline, dual CTAs: **View Packages** · **Request Consultation**
2. `#packages` — tiered bridal package cards (name, inclusions, starting price)
3. `#portfolio` — curated bridal gallery
4. `#before-after` — transformation slider/grid
5. `#faqs` — accordion (pricing, trials, home service, cancellation)
6. `#inquiry` — bridal inquiry form
7. Social proof strip — testimonial cards + link to `/reviews`
8. Secondary CTA — Book Appointment for non-package services

**User action:** Scrolls to explore OR taps **View Packages** (smooth scroll to `#packages`)

**Design intent:** User builds trust before reaching the form. Form is not the first thing they see.

---

#### Phase 2 — Package Evaluation

**Section:** `#packages`

**User action:** Compares 2–3 package tiers (e.g. Essential · Signature · Luxe)

**Each package card shows:**
- Package name
- Included services (makeup, hair, draping, trials, etc.)
- Starting price
- "Enquire About This Package" button → scrolls to `#inquiry` with package pre-selected

**Alternate paths:**

| Branch | Trigger | Result |
|--------|---------|--------|
| C1 — Price concern | Reads FAQs at `#faqs` | Stays on page, builds confidence |
| C2 — Wants more proof | Scrolls to `#portfolio` or `#before-after` | Visual validation |
| C3 — Not ready | Taps WhatsApp | Conversational inquiry instead of form |
| C4 — Wrong service | Realizes they need party makeup only | → `/services/makeup/party-makeup` |

**Analytics event:** `bridal_package_viewed` · `{ package_name }`

---

#### Phase 3 — Portfolio & Trust Validation

**Sections:** `#portfolio` · `#before-after` · testimonials

**User action:** Views bridal transformations, reads 1–2 testimonials

**Cross-links available:**
- "See more bridal work" → `/gallery/bridal`
- "Read all reviews" → `/reviews`
- "Meet our bridal artists" → `/about#team`

**Decision point:** User feels confident enough to inquire.

**Friction reducers:**
- FAQs address common objections (trial availability, travel, timing)
- Before/after images reduce uncertainty
- Google rating badge visible near form

**Analytics event:** `bridal_portfolio_engaged` · `{ sections_viewed }`

---

#### Phase 4 — Bridal Inquiry Form

**Section:** `#inquiry`

**Form fields:**

| Field | Required | Notes |
|-------|----------|-------|
| Name | Yes | |
| Phone | Yes | WhatsApp preferred — primary follow-up channel |
| Email | No | Encouraged for sending package PDFs |
| Wedding Date | Yes | Date picker |
| Package Interest | Yes | Dropdown: Essential / Signature / Luxe / Not Sure |
| Event Type | No | Wedding · Engagement · Reception · Other |
| Message | No | Free text for specific requests |

**User action:** Completes form → taps **Request Bridal Consultation**

**Validation:** Same rules as booking form; wedding date must be future date

**On submit:**
1. Loading state on button
2. Admin email notification with all inquiry details
3. Admin WhatsApp notification
4. Scroll to or navigate to success state

**Analytics event:** `bridal_inquiry_submitted` · `{ package_interest, event_type, days_until_wedding }`

---

#### Phase 5 — Confirmation (Success)

**Display:** Inline success panel at `#inquiry` OR dedicated success state on same page

**Content:**
- Headline: "Thank You — We'll Be in Touch Soon"
- "Our bridal coordinator will contact you within 24 hours via WhatsApp or phone."
- Suggested next steps:
  - **Follow us on Instagram** for more bridal inspiration
  - **Save our contact** — phone number with tap-to-call
  - **Explore our gallery** → `/gallery/bridal`
- Optional: "Book a trial session" → `/book-appointment?service=bridal-makeup`

**Analytics event:** `bridal_inquiry_completed` · `{ entry_point, package_interest }`

---

### 5.4 Alternate Conversion Path — WhatsApp Bridal Inquiry

```
User taps WhatsApp → Bridal Inquiry
        │
        ▼
WhatsApp opens with pre-filled message:
"Hi Luxe Studio, I'm interested in your bridal packages.
 My wedding date is [date]. Could you share more details?"
        │
        ▼
Salon responds manually (off-site conversion)
```

**When to use:** Users who prefer chat over forms, or mobile users after viewing portfolio.

**Analytics event:** `bridal_whatsapp_initiated` · `{ entry_point }`

### 5.5 Bridal Flow — Decision Map

| User State | Recommended Path | CTA |
|------------|------------------|-----|
| Just engaged, early research | Browse packages + portfolio + FAQs | Soft: Follow on Instagram |
| Wedding in 3–6 months | Compare packages → form | **Request Consultation** |
| Wedding in < 30 days | Skip to form or WhatsApp | **Request Consultation** (urgent) |
| Price-sensitive | Read FAQs → Essential package | Package-specific enquire |
| High intent from Instagram | Land on `/bridal` → scroll to form | **Request Consultation** |

### 5.6 Flow Diagram

```mermaid
flowchart TD
    A[Entry: /bridal] --> B[Hero — View Packages or Consult]
    B --> C[#packages — Compare tiers]
    B --> D[#inquiry — Direct if high intent]
    C --> E[#portfolio / #before-after]
    C --> F[#faqs]
    E --> G{Ready to inquire?}
    F --> G
    G -->|Yes| H[#inquiry Form]
    G -->|No| I[WhatsApp / Gallery / Reviews]
    I --> G
    D --> H
    H --> J{Submit OK?}
    J -->|Yes| K[Success — Coordinator will contact]
    J -->|No| H
    K --> L[Book trial / Instagram / Gallery]
```

---

## 6. Flow 3 — Service Discovery

### 6.1 Flow Summary

| Attribute | Detail |
|-----------|--------|
| **Primary goal** | Help undecided visitors find the right service and move toward booking or inquiry |
| **Success metric** | User reaches a service detail page and taps Book or Bridal CTA |
| **Typical duration** | 2–8 minutes |
| **Entry pages** | `/`, `/services`, category pages, Google organic |

### 6.2 Entry Points

| Entry Point | User Intent | Starting Page |
|-------------|-------------|---------------|
| Home — Services Overview | "What do they offer?" | `/` → scroll `#services` or tap category card |
| Nav — Services mega-menu | "I need something specific" | `/services/{category}` or service detail |
| Google — "keratin treatment near me" | Service-specific | `/services/hair/keratin-treatment` |
| Google — "salon services" | Broad browse | `/services` |
| Home — Why Choose Us | Trust-first browser | `/` → `/about` → `/services` |
| Gallery — inspired by image | Visual → service | `/gallery/{category}` → service detail |

### 6.3 Discovery Paths

There are three primary discovery patterns:

---

#### Path A — Category-First (Most Common)

**Persona:** Meera — knows she wants skincare but not which treatment.

```
Home (#services category card: Skin)
        │
        ▼
/services/skin
        │
        ├── Reads category intro + all 3 service cards
        ├── Compares: Facial vs Cleanup vs Detan
        │     (duration, benefits, starting price visible on cards)
        │
        ▼
/services/skin/facial  (detail page)
        │
        ├── Full description, benefits, duration, price
        ├── Gallery strip → /gallery (skin-related work)
        ├── Testimonial card → /reviews
        ├── Related services: Cleanup, Detan
        │
        ▼
[Book This Service] → /book-appointment?service=facial
```

**Steps:** 4 taps · 3 pages · ~3 minutes

---

#### Path B — Hub Browse (Undecided)

**Persona:** Rahul — exploring options for an upcoming event.

```
/services (hub)
        │
        ├── Scans 4 category cards: Hair · Skin · Makeup · Spa
        ├── Bridal callout banner → optional detour to /bridal
        │
        ▼
/services/makeup
        │
        ├── Compares: Party · Engagement · Bridal Makeup
        │
        ▼
/services/makeup/party-makeup
        │
        ├── Reviews link builds confidence
        │
        ▼
[Book This Service] → /book-appointment?service=party-makeup
```

**Steps:** 5 taps · 3 pages · ~5 minutes

---

#### Path C — Search / Deep Link (High Intent)

**Persona:** Sunita — returning client, knows exactly what she wants.

```
Google result OR nav quick link
        │
        ▼
/services/hair/keratin-treatment  (lands directly on detail)
        │
        ├── Confirms price and duration
        │
        ▼
[Book This Service] → /book-appointment?service=keratin-treatment
        │
        ▼
Step 2: Date & Time (service pre-filled)
```

**Steps:** 2 taps · 2 pages · ~90 seconds

---

### 6.4 Service Detail Page — Information Architecture

Every service detail page follows the same scroll order to reduce cognitive load:

| Order | Section | Purpose |
|-------|---------|---------|
| 1 | Hero + breadcrumb | Orientation |
| 2 | Description + benefits | Educate |
| 3 | Duration + starting price | Qualify |
| 4 | Gallery strip | Visual proof |
| 5 | Testimonial (1 card) | Trust |
| 6 | Related services | Cross-sell |
| 7 | Book CTA banner | Convert |

**Sticky element on mobile:** "Book · from ₹___" bar appears after scrolling past hero.

### 6.5 Decision Points & Branching

| Decision | User question | System response |
|----------|---------------|-----------------|
| Which category? | "What do I need?" | `/services` hub with 4 clear category cards |
| Which service? | "What's the difference?" | Comparison-friendly cards with duration + price on category page |
| Is it worth the price? | "Why this salon?" | Benefits list + testimonial + link to `/reviews` |
| Bridal or regular makeup? | "Is this for my wedding?" | Bridal Makeup detail page links prominently to `/bridal` |
| Ready to book? | "How do I proceed?" | Pre-filled booking CTA |

### 6.6 Trust-Building Detours (Part of Discovery)

Discovery is not linear. Users often detour to build confidence:

```
Service detail ──► /reviews (read 2-3 reviews) ──► back ──► Book
Service detail ──► /gallery/{category} (see work) ──► back ──► Book
Service detail ──► /about#certifications ──► back ──► Book
```

**Rule:** Back navigation must return user to same scroll position on service detail page.

### 6.7 Dead-End Prevention

| Risk | Prevention |
|------|------------|
| User reads service but doesn't book | Sticky mobile CTA + WhatsApp |
| User confused between similar services | "Not sure? Chat with us" on category page |
| User price-shopping | Starting price visible on card AND detail — no "contact for price" |
| User wants bridal, not single service | Bridal Spotlight module on Makeup category + Bridal Makeup detail |

### 6.8 Analytics Events (Discovery Funnel)

| Event | Trigger |
|-------|---------|
| `service_hub_viewed` | `/services` page load |
| `service_category_viewed` | Category page load · `{ category }` |
| `service_detail_viewed` | Detail page load · `{ service_slug }` |
| `service_gallery_clicked` | Gallery strip tap |
| `service_review_clicked` | Testimonial / reviews link tap |
| `service_book_cta_clicked` | Book CTA tap · `{ service_slug, page_depth }` |
| `discovery_to_booking` | Booking flow entered from service detail |

### 6.9 Flow Diagram

```mermaid
flowchart TD
    A[Entry] --> B{Entry type?}
    B -->|Home / Hub| C[/services]
    B -->|Category| D[/services/category]
    B -->|Direct / SEO| E[/services/cat/service]
    C --> D
    D --> E
    E --> F{Need more info?}
    F -->|Reviews| G[/reviews]
    F -->|Gallery| H[/gallery/category]
    F -->|About| I[/about]
    G --> E
    H --> E
    I --> E
    F -->|Ready| J[Book CTA]
    D -->|Bridal interest| K[/bridal]
    E -->|Bridal makeup| K
    J --> L[/book-appointment?service=slug]
```

---

## 7. Flow 4 — Instagram Visitor Conversion

### 7.1 Flow Summary

| Attribute | Detail |
|-----------|--------|
| **Primary goal** | Convert Instagram traffic into booking requests or bridal inquiries |
| **Context** | Majority of mobile traffic; short attention span; high visual expectations |
| **Success metrics** | Booking completed · Bridal inquiry submitted · WhatsApp conversation started |
| **Critical constraint** | Page must load < 3 seconds on 4G; first impression within 1 second |

### 7.2 Instagram Traffic Sources

| Source | Typical User Behavior | Deep Link |
|--------|----------------------|-----------|
| Bio link | First-time visitor, brand curious | `/?utm_source=instagram&utm_medium=bio` |
| Story — swipe up / link sticker | Promotion or service highlight | `/services/{category}?utm_source=instagram&utm_medium=story` |
| Bridal post caption link | High-intent bride | `/bridal?utm_source=instagram&utm_medium=post&utm_campaign=bridal` |
| Reel CTA | Quick interest, low patience | `/book-appointment?utm_source=instagram&utm_medium=reel` |
| DM auto-reply link | Warm lead | `/bridal` or `/book-appointment` |
| Comment "BOOK" reply | Engagement-driven | `/book-appointment?utm_source=instagram&utm_medium=comment` |

### 7.3 First 10 Seconds — Critical Window

Instagram users decide within seconds whether to stay or bounce back to the app.

**What must happen immediately on landing:**

| Second | User sees | Purpose |
|--------|-----------|---------|
| 0–1 | Page skeleton → hero image loads | Premium visual confirmation |
| 1–2 | Logo + headline visible | Brand recognition |
| 2–3 | Primary CTA visible without scroll | Clear next action |
| 3–5 | Hero fully rendered | Emotional connection |
| 5–10 | User scrolls OR taps CTA | Engagement signal |

**Mobile-first landing rules:**
- No interstitial, no cookie banner blocking hero (defer to footer)
- Hero image optimized (WebP, < 200KB)
- Sticky Book + WhatsApp bar appears on first scroll

### 7.4 Conversion Paths by Instagram Entry

---

#### Path A — Bio Link (Cold Traffic)

**Persona:** Priya — saw salon on Instagram, taps bio link out of curiosity.

```
Instagram bio link
        │
        ▼
/ (Home) — utm_medium=bio
        │
        ├── 0–5 sec: Hero impresses → scrolls OR taps CTA
        │
        ├── SCROLL PATH (Explorer):
        │     #services → #bridal → #gallery → #testimonials → #instagram
        │     Final CTA section → /book-appointment
        │
        └── CTA PATH (Converter):
              Hero "Book Appointment" → /book-appointment
              OR sticky bar Book → /book-appointment
```

**Expected conversion:** 3–5% to booking flow entry  
**Optimization:** Hero CTA above fold; Instagram feed section reinforces "I already follow them"

---

#### Path B — Bridal Post (Warm Traffic)

**Persona:** Ananya — saw a bridal transformation reel, taps link in caption.

```
Instagram bridal post link
        │
        ▼
/bridal — utm_campaign=bridal
        │
        ├── Recognizes visual style from post in #portfolio
        ├── Scrolls #before-after (high engagement)
        ├── Skims #packages for pricing
        ├── Checks #faqs (1–2 questions)
        │
        ├── CONVERTS → #inquiry form submitted
        │
        └── OR → WhatsApp Bridal Inquiry (preferred by many IG users)
```

**Expected conversion:** 8–15% to inquiry or WhatsApp  
**Optimization:** Portfolio section near top; package prices visible without form

---

#### Path C — Service Story (Targeted Traffic)

**Persona:** Meera — taps link on a "Hair Spa" story highlight.

```
Instagram story link
        │
        ▼
/services/hair — utm_medium=story
        │
        ├── Taps Hair Spa card
        │
        ▼
/services/hair/hair-spa
        │
        ├── Quick read (30 sec)
        │
        ▼
Sticky "Book · from ₹___" → /book-appointment?service=hair-spa
```

**Expected conversion:** 5–10% to booking flow entry  
**Optimization:** Deep link to category, not home — respect the user's intent from the story

---

#### Path D — Reel / Quick CTA (Impulse Traffic)

**Persona:** Student — limited budget, impulse booking intent from promo reel.

```
Instagram reel CTA
        │
        ▼
/book-appointment — utm_medium=reel
        │
        ├── Step 1: Select service (or pre-selected if reel was service-specific)
        ├── Step 2: Date/time
        ├── Step 3: Details
        │
        ▼
Confirmation
```

**Expected conversion:** 4–8% to completed booking  
**Optimization:** Shortest path; minimize steps; show starting prices early to qualify budget

---

### 7.5 Instagram-Specific UX Patterns

| Pattern | Implementation |
|---------|----------------|
| Visual continuity | Hero and gallery images match Instagram aesthetic (warm tones, gold accents) |
| Instagram feed on Home | `#instagram` section — "As seen on our Instagram" with live feed |
| Tap-to-return anxiety | No full-screen modals that feel like leaving the site |
| Thumb zone CTAs | Primary buttons in bottom 40% of screen |
| WhatsApp as peer to form | Equal visual weight — many IG users prefer chat |
| Social proof fast | Testimonials visible on Home without deep navigation |

### 7.6 Instagram → Site → Conversion Funnel

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  INSTAGRAM   │────►│   LANDING    │────►│  ENGAGEMENT  │────►│  CONVERSION  │
│  Touchpoint  │     │   Page       │     │  2+ sections │     │  Action      │
└──────────────┘     └──────────────┘     └──────────────┘     └──────────────┘
     │                      │                     │                    │
  Bio/Post/              Home or              Scroll /            Book /
  Story/Reel             Deep link            Browse              Bridal /
                                              Gallery              WhatsApp
```

### 7.7 Bounce Recovery (Within Session)

Instagram users bounce quickly. If they leave without converting:

| Signal | On-site Recovery | Off-site Recovery |
|--------|------------------|-------------------|
| Scrolled to `#bridal` but didn't submit | — | Instagram retargeting ad |
| Started booking, abandoned Step 2 | — | WhatsApp follow-up (if phone captured — not in Phase 1) |
| Viewed 3+ pages, no conversion | Footer CTA on last page | Instagram story reminder |
| Tapped WhatsApp, didn't send | — | No action |

**Phase 1 note:** No exit-intent pop-ups. Premium brand relies on content quality and easy CTAs.

### 7.8 Analytics & Attribution

**UTM parameters (required on all Instagram links):**

| Parameter | Values |
|-----------|--------|
| `utm_source` | `instagram` |
| `utm_medium` | `bio` · `post` · `story` · `reel` · `comment` · `dm` |
| `utm_campaign` | `bridal` · `booking` · `services` · `promo` (optional) |

**Key funnel events:**

| Stage | Event |
|-------|-------|
| Land | `ig_landing` · `{ medium, campaign, page }` |
| Engage | `ig_scroll_depth` · `{ percent: 25/50/75/100 }` |
| Intent | `ig_cta_clicked` · `{ cta_type: book/bridal/whatsapp }` |
| Convert | `booking_completed` or `bridal_inquiry_completed` · `{ utm_* }` |

**Success KPI (3-month target from requirements):**
- Increased Instagram conversion rate (baseline TBD at launch)
- 100+ appointment requests
- 50+ bridal inquiries

### 7.9 Instagram Flow Diagram

```mermaid
flowchart TD
    IG[Instagram] --> B{Link type?}
    B -->|Bio| H[Home /]
    B -->|Bridal post| BR[/bridal]
    B -->|Service story| SC[/services/category]
    B -->|Reel CTA| BK[/book-appointment]

    H --> E{User behavior?}
    E -->|Quick CTA| BK
    E -->|Explorer| S[Scroll: services → bridal → gallery]
    S --> C{Convinced?}
    C -->|Book| BK
    C -->|Bridal| BR
    C -->|Chat| WA[WhatsApp]

    BR --> F[#inquiry or WhatsApp]
    SC --> SD[Service detail]
    SD --> BK

    BK --> OK[Booking confirmed]
    F --> OK2[Inquiry submitted]
    WA --> OK3[Chat started]
```

---

## 8. Cross-Flow Connections

Users frequently move between flows. These handoffs must be seamless:

| From | To | Trigger | Handoff behavior |
|------|----|---------|------------------|
| Service Discovery | Appointment Booking | Book CTA | Pre-fill `?service={slug}` |
| Service Discovery | Bridal Inquiry | Bridal Makeup detail → Bridal Studio | Open `/bridal#packages` |
| Instagram → Home | Bridal Inquiry | Bridal section scroll | `/bridal` |
| Instagram → Home | Appointment Booking | Hero or sticky CTA | `/book-appointment` |
| Appointment Booking | Bridal Inquiry | Selects Bridal Makeup | Prompt with link to `/bridal` |
| Bridal Inquiry | Appointment Booking | "Book a trial" post-inquiry | `/book-appointment?service=bridal-makeup` |
| Any flow | WhatsApp | Floating button | Pre-filled message by context |
| Any flow | Contact | Footer / map need | `/contact` |

---

## 9. Accessibility & Form Standards (All Flows)

| Requirement | Standard |
|-------------|----------|
| Touch targets | Min 44×44px |
| Form labels | Visible, not placeholder-only |
| Error messages | Associated with fields via `aria-describedby` |
| Focus order | Logical top-to-bottom |
| Color contrast | WCAG AA on ivory/black/gold palette |
| Phone input | `type="tel"`, numeric keyboard on mobile |
| Date input | Accessible date picker, not free-text only |
| Loading states | `aria-busy` on submit buttons |
| Success states | Announced to screen readers |

---

## 10. Acceptance Criteria Summary

### Appointment Booking
- [ ] User can complete booking in 3 steps from any entry point
- [ ] Service pre-selection via `?service=` works
- [ ] Admin receives email + WhatsApp on successful submit
- [ ] Confirmation page shows summary and WhatsApp follow-up option
- [ ] Flow completable in ≤ 6 taps from sticky mobile CTA

### Bridal Inquiry
- [ ] `/bridal` page includes all 5 sections (packages, portfolio, before/after, FAQs, form)
- [ ] Form submission triggers admin email + WhatsApp
- [ ] Package pre-selection scrolls to form with dropdown set
- [ ] WhatsApp bridal quick action works from floating button
- [ ] User can complete inquiry without leaving `/bridal`

### Service Discovery
- [ ] Any service reachable in ≤ 3 clicks from Home
- [ ] All service cards show duration + starting price
- [ ] Service detail pages include gallery, testimonial, related services, book CTA
- [ ] Back navigation preserves scroll position
- [ ] Bridal cross-links present on Makeup category and Bridal Makeup detail

### Instagram Visitor Conversion
- [ ] All Instagram deep links resolve correctly with UTM params
- [ ] Home loads hero + CTA in < 3 seconds on 4G
- [ ] Sticky Book + WhatsApp bar on mobile after first scroll
- [ ] Bio, bridal post, story, and reel each have documented landing paths
- [ ] Analytics events fire for landing, engagement, and conversion with UTM attribution

---

*These user flows align with [ClientRequirements.md](./ClientRequirements.md) and [Sitemap.md](./Sitemap.md). They should be referenced during wireframing, prototyping, and QA test case authoring.*

# Luxe Studio Salon & Spa — Wireframes

**Document Owner:** UX Design  
**Version:** 1.0  
**Sources:** [ClientRequirements.md](./ClientRequirements.md) · [Sitemap.md](./Sitemap.md) · [DesignSystem.md](./DesignSystem.md) · [Components.md](./Components.md) · [UserFlows.md](./UserFlows.md)  
**Last Updated:** June 2026

---

## 1. Document Conventions

### Wireframe Legend

```
┌─────────────┐  Container / section boundary
│   Content   │  Text or media block
[  Button  ]   Primary CTA (gold)
(  Button  )   Secondary CTA (outline)
───            Divider
▓▓▓            Image / photo placeholder
★              Bridal emphasis
```

### Global Chrome (All Pages)

Present on every page except where noted.

| Element | Desktop | Mobile |
|---------|---------|--------|
| **Header** | Logo left · Nav center · Book CTA right · 80px height | Logo left · Hamburger right · 64px fixed black bar |
| **WhatsApp FAB** | Bottom-right, 56px | Bottom-left (avoids sticky bar clash) |
| **Sticky Mobile Bar** | Hidden | Book + WhatsApp · fixed bottom · after first scroll |
| **Footer CTA Band** | On Home, About, Services, Gallery | Same, stacked buttons |
| **Footer** | 4 columns · 1200px max | Stacked single column |

---

## 2. Home (`/`)

**Page goal:** First impression, route visitors to booking and bridal inquiry.  
**Theme rhythm:** Dark → Light → Light → Dark → Accent → Light → Dark → Light → Dark → Dark

---

### Section 1 — Hero Banner

**Anchor:** — (top of page)  
**Theme:** Dark

#### Purpose
Establish premium brand identity within 3 seconds. Give Instagram visitors an immediate conversion path without scrolling.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│ [Logo]   Services ▾  Bridal Studio★  Gallery  About  Reviews  [Book Appt] │
├────────────────────────────────────────────────────────────────────────────┤
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│                                                                            │
│  LUXE STUDIO                                                               │
│  Where Beauty Meets Luxury                                                 │
│  Premium unisex salon & spa — hair, skin, makeup, and bridal services.     │
│                                                                            │
│  [ Book Appointment ]    ( Bridal Consultation )                           │
│                                                                            │
│                                                         │ scroll indicator │
└────────────────────────────────────────────────────────────────────────────┘
```

- Full viewport height (100vh, max 900px)
- Bottom-heavy dark overlay on hero image/video
- Content aligned bottom-left third
- Header transparent → solid black on scroll

#### Content

| Element | Copy / Asset |
|---------|--------------|
| Overline | LUXE STUDIO |
| Headline | Where Beauty Meets Luxury |
| Subtext | Premium unisex salon & spa offering hair, skin, makeup, and bridal services in [City]. |
| Background | Luxury salon interior or beauty shot — WebP, < 200KB, optional muted loop video |

#### CTA

| Button | Type | Destination |
|--------|------|-------------|
| Book Appointment | Primary (gold) | `/book-appointment` |
| Bridal Consultation | Secondary (outline) | `/bridal` |

#### Mobile Layout

```
┌──────────────────────┐
│ [Logo]        [☰]   │
├──────────────────────┤
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│                      │
│  Where Beauty        │
│  Meets Luxury        │
│                      │
│  Short subtext       │
│                      │
│  [ Book Appointment] │
│  ( Bridal Consult )  │
│         │            │
└──────────────────────┘
│ [Book]  [WhatsApp]  │  ← sticky bar after scroll
└──────────────────────┘
```

- Headline centered, 40px
- CTAs stacked full-width
- Hero min-height 600px
- No scroll indicator on mobile (optional)

---

### Section 2 — Services Overview

**Anchor:** `#services`  
**Theme:** Light (ivory)

#### Purpose
Give undecided visitors a scannable overview of all four service categories and route them to the Services hub or a specific category.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         OUR SERVICES                                       │
│              Curated treatments for every occasion                         │
│                                                                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │▓▓▓▓▓▓▓▓▓▓▓▓▓▓│  │▓▓▓▓▓▓▓▓▓▓▓▓▓▓│  │▓▓▓▓▓▓▓▓▓▓▓▓▓▓│  │▓▓▓▓▓▓▓▓▓▓▓▓▓▓│   │
│  │    HAIR      │  │    SKIN      │  │   MAKEUP     │  │     SPA      │   │
│  │  5 services  │  │  3 services  │  │  3 services  │  │  2 services  │   │
│  │  Explore →   │  │  Explore →   │  │  Explore →   │  │  Explore →   │   │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘   │
│                                                                            │
│                    View All Services →                                     │
└────────────────────────────────────────────────────────────────────────────┘
```

- 4-column equal grid, 1200px container
- Category cards: image top, title, service count, ghost link
- 96px vertical section padding

#### Content

| Card | Title | Subtext | Link |
|------|-------|---------|------|
| 1 | Hair | Cuts, color, treatments & styling | `/services/hair` |
| 2 | Skin | Facials, cleanup & detan | `/services/skin` |
| 3 | Makeup | Party, engagement & bridal | `/services/makeup` |
| 4 | Spa | Head spa & body spa | `/services/spa` |

#### CTA

| Element | Destination |
|---------|-------------|
| Each card | Respective category page |
| View All Services | `/services` |

#### Mobile Layout

- Section headline centered
- 2×2 card grid, 16px gap
- Cards stack image + text vertically
- "View All Services" full-width ghost link below grid

---

### Section 3 — About Salon (Teaser)

**Anchor:** `#about`  
**Theme:** Light (ivory)

#### Purpose
Build trust with a brief brand story. Encourage deeper exploration on the About page without overwhelming the homepage.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                                                                            │
│  ┌─────────────────────────┐    ABOUT LUXE STUDIO                          │
│  │                         │    A sanctuary of refined beauty               │
│  │   ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓   │                                               │
│  │   ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓   │    2–3 sentence salon story teaser. Founded   │
│  │   ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓   │    on passion for luxury grooming in a calm,  │
│  │                         │    hygienic environment.                       │
│  └─────────────────────────┘                                               │
│                                Our Story →                                 │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘
```

- 50/50 split: image left, text right
- Image aspect ratio 4:5
- Text max-width 65ch

#### Content

| Element | Copy |
|---------|------|
| Overline | ABOUT LUXE STUDIO |
| Headline | A sanctuary of refined beauty |
| Body | 2–3 sentences on salon founding, philosophy, and premium positioning |
| Image | Salon interior or team at work |

#### CTA

| Button | Type | Destination |
|--------|------|-------------|
| Our Story | Ghost link | `/about` |

#### Mobile Layout

- Image full-width on top (16:9 crop)
- Text stacked below with 24px gap
- CTA left-aligned below body copy

---

### Section 4 — Why Choose Us

**Anchor:** `#why-us`  
**Theme:** Light (ivory) → cards on white

#### Purpose
Differentiate from competitors with four concrete trust signals before asking for a booking.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         WHY CHOOSE US                                      │
│              The Luxe Studio difference                                      │
│                                                                            │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │  [icon]     │  │  [icon]     │  │  [icon]     │  │  [icon]     │        │
│  │  Certified  │  │  Premium    │  │  Hygienic   │  │ Personal-   │        │
│  │  Profession-│  │  Products   │  │  Environ-   │  │  ized       │        │
│  │  als        │  │             │  │  ment       │  │  Experience │        │
│  │  Short desc │  │  Short desc │  │  Short desc │  │  Short desc │        │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘        │
│                                                                            │
│              Learn about our certifications →                              │
└────────────────────────────────────────────────────────────────────────────┘
```

- 4-column feature grid
- White elevated cards on ivory background
- Stroke icons, gold accent, 24px icon size

#### Content

| Feature | Title | Description |
|---------|-------|-------------|
| 1 | Certified Professionals | Expert stylists and therapists trained in the latest techniques |
| 2 | Premium Products | International luxury brands for superior results |
| 3 | Hygienic Environment | Spotless stations, sterilized tools, and strict sanitation protocols |
| 4 | Personalized Experience | Consultations tailored to your style, skin, and occasion |

#### CTA

| Link | Destination |
|------|-------------|
| Learn about our certifications | `/about#certifications` |

#### Mobile Layout

- 2×2 grid on tablet; single column stack on small phones
- Each card: icon + title + 2-line description
- 16px gap between cards

---

### Section 5 — Featured Bridal Services

**Anchor:** — (routes to `/bridal`, not scroll anchor)  
**Theme:** Accent (dark + gold)

#### Purpose
Highlight highest-value service line. Capture bridal intent from homepage visitors before they leave.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│                                                                            │
│  ★ BRIDAL STUDIO              ┌────────────────────────────┐              │
│  Your wedding day,            │▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│              │
│  perfected                  │▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│              │
│                               │▓▓ bridal transformation ▓▓│              │
│  Bridal makeup, hair, and     └────────────────────────────┘              │
│  draping packages from ₹XX,XXX                                             │
│                                                                            │
│  [ View Packages ]    [ Request Consultation ]                             │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘
```

- 55/45 split: copy left, bridal image right
- Gold ★ badge on overline
- Dark background with subtle gold border accent

#### Content

| Element | Copy |
|---------|------|
| Overline | ★ BRIDAL STUDIO |
| Headline | Your wedding day, perfected |
| Body | Bridal makeup, hair styling, and draping packages crafted for your special day. |
| Price teaser | Packages from ₹XX,XXX |
| Image | Bridal transformation — warm golden tones |

#### CTA

| Button | Type | Destination |
|--------|------|-------------|
| View Packages | Secondary | `/bridal#packages` |
| Request Consultation | Primary | `/bridal#inquiry` |

#### Mobile Layout

- Image full-width on top
- Copy and CTAs stacked below on dark background
- Both CTAs full-width, primary on top

---

### Section 6 — Gallery Preview

**Anchor:** `#gallery`  
**Theme:** Light (ivory)

#### Purpose
Provide visual proof of work quality. Drive visitors to the full gallery.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         OUR WORK                                           │
│              Transformations we're proud of                                  │
│                                                                            │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐       │
│  │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│       │
│  │  Hair  │ │ Makeup │ │ Bridal │ │  Hair  │ │ Bridal │ │Interior│       │
│  └────────┘ └────────┘ └────────┘ └────────┘ └────────┘ └────────┘       │
│                                                                            │
│                    View Full Gallery →                                     │
└────────────────────────────────────────────────────────────────────────────┘
```

- Horizontal row of 6 images, 3:4 portrait aspect
- Hover: scale 1.03 + category label overlay
- 16px gap

#### Content

- 6 curated images spanning Hair, Makeup, Bridal, Interior categories
- Category label on hover only

#### CTA

| Link | Destination |
|------|-------------|
| View Full Gallery | `/gallery` |
| Each image (optional) | `/gallery/{category}` |

#### Mobile Layout

- Horizontal scroll strip (swipe), 2.5 images visible
- Snap scroll to image centers
- "View Full Gallery" centered below strip

---

### Section 7 — Testimonials

**Anchor:** `#testimonials`  
**Theme:** Dark (black)

#### Purpose
Social proof from real clients. Reduce booking anxiety with ratings and quotes.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         WHAT OUR CLIENTS SAY                               │
│                                                                            │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐         │
│  │ [avatar] ★★★★★  │  │ [avatar] ★★★★★  │  │ [avatar] ★★★★★  │         │
│  │ "Quote text in   │  │ "Quote text..."  │  │ "Quote text..."  │         │
│  │  italic serif"   │  │                  │  │                  │         │
│  │ — Name, Service  │  │ — Name, Service  │  │ — Name, Service  │         │
│  └──────────────────┘  └──────────────────┘  └──────────────────┘         │
│                                                                            │
│                    Read All Reviews →                                      │
└────────────────────────────────────────────────────────────────────────────┘
```

- 3-column testimonial cards
- Dark elevated card surfaces (`#1A1A1A`)
- Gold stars, Playfair italic quotes

#### Content

| Card | Fields |
|------|--------|
| Each | Avatar (48px), 5-star rating, quote (max 120 chars), client name, service received |

#### CTA

| Link | Destination |
|------|-------------|
| Read All Reviews | `/reviews` |

#### Mobile Layout

- Single card visible with horizontal swipe (user-initiated)
- Dot indicators below (3 dots)
- Or vertical stack of 2 cards with "Read All" below

---

### Section 8 — Instagram Feed

**Anchor:** `#instagram`  
**Theme:** Light (ivory)

#### Purpose
Reinforce brand presence for Instagram visitors. Show content continuity between social and website.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│  INSTAGRAM                                              [@luxestudio]      │
│  As seen on our feed                                                       │
│                                                                            │
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐                               │
│  │▓▓▓▓│ │▓▓▓▓│ │▓▓▓▓│ │▓▓▓▓│ │▓▓▓▓│ │▓▓▓▓│  ← auto-updated posts        │
│  └────┘ └────┘ └────┘ └────┘ └────┘ └────┘                               │
│                                                                            │
│                    Follow on Instagram →                                   │
└────────────────────────────────────────────────────────────────────────────┘
```

- 6-post grid, square aspect ratio
- API-driven or embed widget
- Skeleton shimmer while loading

#### Content

- Latest 6 Instagram posts
- Handle: @luxestudio (placeholder)

#### CTA

| Link | Destination |
|------|-------------|
| Follow on Instagram | External Instagram profile |
| Each post | External post URL (optional) |

#### Mobile Layout

- 3×2 grid or horizontal scroll of 4 visible posts
- Instagram handle prominent at top

---

### Section 9 — Appointment CTA

**Anchor:** `#book`  
**Theme:** Dark (black)

#### Purpose
Final conversion opportunity before footer. Catch visitors who scrolled the full page.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                                                                            │
│              Ready for your next transformation?                             │
│         Book your appointment and experience luxury beauty.                │
│                                                                            │
│         [ Book Appointment ]    ( Bridal Consultation )                      │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘
```

- Centered text, 80px vertical padding
- Dual CTA matching hero

#### Content

| Element | Copy |
|---------|------|
| Headline | Ready for your next transformation? |
| Subtext | Book your appointment and experience luxury beauty today. |

#### CTA

| Button | Type | Destination |
|--------|------|-------------|
| Book Appointment | Primary | `/book-appointment` |
| Bridal Consultation | Secondary | `/bridal` |

#### Mobile Layout

- Centered headline, 28px
- Stacked full-width CTAs
- 64px vertical padding

---

### Section 10 — Footer

**Theme:** Dark (black)

#### Purpose
Persistent navigation, NAP consistency, and secondary conversion paths.

#### Layout

See [Sitemap.md — Footer Structure](./Sitemap.md#5-footer-structure). Standard 4-column footer on all pages.

#### CTA

| Element | Destination |
|---------|-------------|
| Book Appointment (Services column) | `/book-appointment` |
| Bridal Studio ★ (Explore column) | `/bridal` |
| WhatsApp (Get in Touch) | WhatsApp deep link |

#### Mobile Layout

- Accordion or stacked columns: Brand → Explore → Services → Get in Touch
- Social icons horizontal row below logo
- Copyright + legal links at bottom

---

## 3. About (`/about`)

**Page goal:** Build credibility through story, team, and credentials.  
**Theme rhythm:** Dark hero → Light sections alternating

---

### Section 1 — Page Hero

**Theme:** Dark

#### Purpose
Orient the visitor and set a premium, personal tone for the brand story.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│ Home › About Us                                                            │
├────────────────────────────────────────────────────────────────────────────┤
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│                                                                            │
│  ABOUT US                                                                  │
│  Our Story                                                                 │
│  Discover the passion and craftsmanship behind Luxe Studio.                │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘
```

- 50vh height (not full-screen)
- Breadcrumb above hero
- Centered or left-aligned headline

#### Content

| Element | Copy |
|---------|------|
| Breadcrumb | Home › About Us |
| Overline | ABOUT US |
| Headline | Our Story |
| Subtext | Discover the passion and craftsmanship behind Luxe Studio. |

#### CTA

None in hero — scroll to engage.

#### Mobile Layout

- Breadcrumb collapses to `‹ Home`
- Headline 36px, centered
- Hero height 40vh

---

### Section 2 — Salon Story

**Anchor:** —  
**Theme:** Light

#### Purpose
Tell the founding narrative and brand philosophy in depth.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                                                                            │
│  ┌─────────────────────────┐    THE LUXE STUDIO STORY                      │
│  │   ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓   │                                               │
│  │   ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓   │    3–4 paragraphs: founding story, mission,   │
│  │   ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓   │    vision for premium beauty in [City].       │
│  │   salon founding img  │    Unisex salon, luxury positioning.          │
│  └─────────────────────────┘                                               │
│                                                                            │
│                              Explore Our Services →                        │
└────────────────────────────────────────────────────────────────────────────┘
```

- 45/55 split: image left, long-form text right

#### Content

- 3–4 paragraphs of salon history, mission, values
- Founding year, location, unisex positioning
- Editorial salon photography

#### CTA

| Link | Destination |
|------|-------------|
| Explore Our Services | `/services` |

#### Mobile Layout

- Image full-width top
- Text below, 16px body

---

### Section 3 — Founder Message

**Anchor:** `#founder`  
**Theme:** Light (elevated white card)

#### Purpose
Humanize the brand with a personal message from the founder.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │                                                                      │  │
│  │  ┌────────┐   "A personal quote from the founder about their         │  │
│  │  │▓▓▓▓▓▓▓▓│    vision for luxury beauty and client experience."     │  │
│  │  │ avatar │                                                          │  │
│  │  └────────┘   — Founder Name, Founder & Creative Director           │  │
│  │                                                                      │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────────────┘
```

- Centered card, max-width 800px
- Large quote typography (Playfair italic)
- 80px circular founder photo

#### Content

| Element | Copy |
|---------|------|
| Quote | Personal founder message, 2–3 sentences |
| Attribution | Founder Name, Founder & Creative Director |
| Photo | Professional founder headshot |

#### CTA

None.

#### Mobile Layout

- Card full-width with 20px padding
- Photo centered above quote
- Quote 20px italic

---

### Section 4 — Team Introduction

**Anchor:** `#team`  
**Theme:** Light

#### Purpose
Introduce stylists and therapists to build confidence in service quality.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         MEET OUR TEAM                                      │
│              The artists behind your transformation                        │
│                                                                            │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │  [photo]    │  │  [photo]    │  │  [photo]    │  │  [photo]    │       │
│  │  Name       │  │  Name       │  │  Name       │  │  Name       │       │
│  │  Role       │  │  Role       │  │  Role       │  │  Role       │       │
│  │  Specialty  │  │  Specialty  │  │  Specialty  │  │  Specialty  │       │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘       │
└────────────────────────────────────────────────────────────────────────────┘
```

- 4-column grid (adjust to team size)
- Photo 3:4 portrait, 80px radius top

#### Content

| Card | Fields |
|------|--------|
| Each | Photo, full name, role (e.g. Senior Stylist), specialty (e.g. Bridal Makeup) |

#### CTA

Optional: team card links to `/gallery/{category}` matching specialty.

#### Mobile Layout

- 2-column grid
- Or horizontal scroll with snap

---

### Section 5 — Certifications

**Anchor:** `#certifications`  
**Theme:** Light

#### Purpose
Validate professional credentials and training standards.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         CERTIFICATIONS & TRAINING                          │
│                                                                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │
│  │ [logo]   │  │ [logo]   │  │ [logo]   │  │ [logo]   │  │ [logo]   │    │
│  │ Cert name│  │ Cert name│  │ Cert name│  │ Cert name│  │ Cert name│    │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  └──────────┘    │
└────────────────────────────────────────────────────────────────────────────┘
```

- Horizontal row of certification badges
- Grayscale logos, gold on hover

#### Content

- 4–6 certification logos with names (e.g. L'Oréal Professionnel, Schwarzkopf, NYKAA Training)

#### CTA

None.

#### Mobile Layout

- Horizontal scroll strip of badges
- 3 visible at a time

---

### Section 6 — Awards

**Anchor:** `#awards`  
**Theme:** Light (ivory) with divider above

#### Purpose
Further establish premium positioning with industry recognition.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         AWARDS & RECOGNITION                               │
│                                                                            │
│  ★ Best Bridal Makeup Artist — [Award Body], 2024                          │
│  ─────────────────────────────────────────────────────────────────────     │
│  ★ Top Rated Salon — [Platform], 2023                                        │
│  ─────────────────────────────────────────────────────────────────────     │
│  ★ Excellence in Customer Service — [Organization], 2023                   │
└────────────────────────────────────────────────────────────────────────────┘
```

- Vertical list with gold star icons
- Thin dividers between items
- Max-width 720px, centered

#### Content

- Award name, issuing body, year (3–5 items)

#### CTA

None.

#### Mobile Layout

- Same list layout, full-width
- 14px body text

---

### Section 7 — Salon Environment

**Anchor:** `#environment`  
**Theme:** Light

#### Purpose
Showcase the physical space — cleanliness, ambiance, and luxury fit-out.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         OUR SPACE                                          │
│              Step inside Luxe Studio                                       │
│                                                                            │
│  ┌────────────────┐  ┌────────┐  ┌────────┐                               │
│  │                │  │▓▓▓▓▓▓▓▓│  │▓▓▓▓▓▓▓▓│                               │
│  │  ▓▓▓▓▓▓▓▓▓▓   │  │▓▓▓▓▓▓▓▓│  │▓▓▓▓▓▓▓▓│                               │
│  │  ▓▓▓▓▓▓▓▓▓▓   │  └────────┘  └────────┘                               │
│  │  large interior│  ┌────────┐  ┌────────┐                               │
│  │                │  │▓▓▓▓▓▓▓▓│  │▓▓▓▓▓▓▓▓│                               │
│  └────────────────┘  └────────┘  └────────┘                               │
│                                                                            │
│                    View Interior Gallery →                                 │
└────────────────────────────────────────────────────────────────────────────┘
```

- Masonry-style grid: 1 large + 4 smaller images
- Interior photography from `/gallery/interior`

#### Content

- 5 interior images: reception, styling stations, spa room, bridal suite, product display

#### CTA

| Link | Destination |
|------|-------------|
| View Interior Gallery | `/gallery/interior` |

#### Mobile Layout

- 2-column masonry grid
- Large image spans full width on top

---

### Section 8 — Why Choose Us

**Theme:** Light

Same layout and content as [Home Section 4](#section-4--why-choose-us). Links to `#certifications` on same page.

---

### Section 9 — Footer CTA Band + Footer

Same as global. Dual CTA: Book + Bridal.

---

## 4. Services (`/services`)

**Page goal:** Service discovery hub — route visitors to the right category.  
Includes wireframes for **Hub**, **Category**, and **Service Detail** sub-pages.

---

### 4A. Services Hub (`/services`)

#### Section 1 — Page Hero

**Theme:** Dark

##### Purpose
Orient visitors and communicate the breadth of services offered.

##### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│ Home › Services                                                            │
├────────────────────────────────────────────────────────────────────────────┤
│  OUR SERVICES                                                              │
│  Salon Services                                                            │
│  Hair, skin, makeup, and spa treatments crafted for luxury and results.    │
└────────────────────────────────────────────────────────────────────────────┘
```

##### Content

| Element | Copy |
|---------|------|
| Breadcrumb | Home › Services |
| Overline | OUR SERVICES |
| Headline | Salon Services |
| Subtext | Hair, skin, makeup, and spa treatments crafted for luxury and results. |

##### CTA

None in hero.

##### Mobile Layout

- Collapsed breadcrumb, centered headline

---

#### Section 2 — Category Grid

**Theme:** Light

##### Purpose
Primary navigation into four service categories.

##### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│  ┌──────────────────────┐  ┌──────────────────────┐                       │
│  │▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│  │▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│                       │
│  │       HAIR          │  │       SKIN           │                       │
│  │  5 services         │  │  3 services          │                       │
│  │  Cuts, color, spa,  │  │  Facials, cleanup,   │                       │
│  │  keratin & styling  │  │  detan               │                       │
│  │  Explore →          │  │  Explore →           │                       │
│  └──────────────────────┘  └──────────────────────┘                       │
│  ┌──────────────────────┐  ┌──────────────────────┐                       │
│  │▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│  │▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│                       │
│  │      MAKEUP         │  │        SPA           │                       │
│  │  3 services         │  │  2 services          │                       │
│  │  Party, engagement, │  │  Head spa, body spa  │                       │
│  │  bridal makeup      │  │                      │                       │
│  │  Explore →          │  │  Explore →           │                       │
│  └──────────────────────┘  └──────────────────────┘                       │
└────────────────────────────────────────────────────────────────────────────┘
```

- 2×2 large category cards (larger than homepage preview)
- Each card: image, title, service count, short description, link

##### Content

| Category | Services | Description |
|----------|----------|-------------|
| Hair | 5 | Cuts, color, spa, keratin & styling |
| Skin | 3 | Facials, cleanup, detan |
| Makeup | 3 | Party, engagement, bridal makeup |
| Spa | 2 | Head spa, body spa |

##### CTA

| Card | Destination |
|------|-------------|
| Each category | `/services/{category}` |

##### Mobile Layout

- Single column stack of 4 full-width cards
- Image 16:9 on top of each card

---

#### Section 3 — Bridal Callout Banner

**Theme:** Accent (dark)

##### Purpose
Upsell bridal services from the services hub.

##### Layout

```
┌────────────────────────────────────────────────────────────────────────────┐
│  ★ Planning your wedding? Explore our Bridal Studio with packages,         │
│    portfolio, and personalized consultations.                              │
│                                              [ Visit Bridal Studio ]       │
└────────────────────────────────────────────────────────────────────────────┘
```

##### CTA

| Button | Destination |
|--------|-------------|
| Visit Bridal Studio | `/bridal` |

##### Mobile Layout

- Text stacked above full-width button

---

#### Section 4 — Why Choose Us + Footer CTA + Footer

Reused from About/Home patterns.

---

### 4B. Category Page (`/services/{category}`) — Example: Hair

#### Section 1 — Page Hero + Breadcrumb

**Theme:** Dark (compact)

```
Home › Services › Hair

HAIR SERVICES
Expert cuts, color, and treatments
```

#### Section 2 — Category Intro

**Theme:** Light

- 1–2 sentence category description, max 65ch
- Optional category hero image (inline, not full bleed)

#### Section 3 — Service List

**Theme:** Light (white cards)

##### Purpose
Display all services in the category with enough detail to compare and choose.

##### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│  ┌─────────────────────────────┐  ┌─────────────────────────────┐         │
│  │ HAIRCUT                     │  │ STYLING                     │         │
│  │ Precision cuts tailored...  │  │ Event-ready styling...      │         │
│  │ ○ 45 min   from ₹800       │  │ ○ 60 min   from ₹1,200     │         │
│  │ Learn More →  [ Book ]     │  │ Learn More →  [ Book ]     │         │
│  └─────────────────────────────┘  └─────────────────────────────┘         │
│  ┌─────────────────────────────┐  ┌─────────────────────────────┐         │
│  │ COLORING                    │  │ HAIR SPA                    │         │
│  │ ...                         │  │ ...                         │         │
│  └─────────────────────────────┘  └─────────────────────────────┘         │
│  ┌─────────────────────────────┐                                          │
│  │ KERATIN TREATMENT           │                                          │
│  │ ...                         │                                          │
│  └─────────────────────────────┘                                          │
└────────────────────────────────────────────────────────────────────────────┘
```

- 2-column service card grid
- Each card: name, 2-line description, duration, price, Learn More + Book

##### Content (per card)

| Field | Example |
|-------|---------|
| Name | Haircut |
| Description | Precision cuts tailored to your face shape and lifestyle |
| Duration | 45 min |
| Price | from ₹800 |

##### CTA

| Element | Destination |
|---------|-------------|
| Learn More | `/services/hair/{service}` |
| Book | `/book-appointment?service={slug}` |

##### Mobile Layout

- Single column stack
- Book button full-width at card bottom

---

#### Section 4 — Gallery Strip

**Theme:** Light

- 4-image horizontal preview of hair work
- CTA: View Hair Gallery → `/gallery/hair`

---

#### Section 5 — Sibling Categories

**Theme:** Light

- "Explore other services" — 3 compact links to Skin, Makeup, Spa

---

#### Section 6 — Book CTA Banner + Footer

Standard dual CTA band.

**Makeup category only:** Insert Bridal Spotlight module above service list.

---

### 4C. Service Detail Page (`/services/{category}/{service}`) — Example: Keratin Treatment

#### Section 1 — Breadcrumb + Hero

**Theme:** Light

```
Home › Services › Hair › Keratin Treatment

KERATIN TREATMENT
Smooth, frizz-free hair that lasts
```

- No large hero image — compact text header
- Breadcrumb full path

#### Section 2 — Service Detail

**Theme:** Light

##### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│  ┌─────────────────────────┐    KERATIN TREATMENT                           │
│  │   ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓   │                                               │
│  │   service image       │    Full description paragraph(s).                │
│  │   ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓   │                                               │
│  └─────────────────────────┘    ○ 3 hours        from ₹8,000               │
│                                                                            │
│                                BENEFITS                                    │
│                                • Frizz-free smoothness                     │
│                                • Long-lasting results (up to 3 months)     │
│                                • Restores shine and manageability          │
│                                                                            │
│                                [ Book This Service ]                       │
└────────────────────────────────────────────────────────────────────────────┘
```

##### Content

| Field | Required |
|-------|----------|
| Description | 2–3 paragraphs |
| Duration | e.g. 3 hours |
| Starting price | e.g. from ₹8,000 |
| Benefits | 3–5 bullet points |
| Image | Service-specific editorial photo |

##### CTA

| Button | Destination |
|--------|-------------|
| Book This Service | `/book-appointment?service=keratin-treatment` |

##### Mobile Layout

- Image full-width top
- Sticky bar after scroll: "Keratin · from ₹8,000 · [Book]"
- Benefits as vertical list

---

#### Section 3 — Gallery Strip

4 curated images → `/gallery/hair`

#### Section 4 — Testimonial Card

Single testimonial for this service category → link to `/reviews`

#### Section 5 — Related Services

2–3 sibling service cards (e.g. Hair Spa, Coloring)

**Bridal Makeup detail only:** Bridal Spotlight → `/bridal`

#### Section 6 — Book CTA Banner + Footer

---

## 5. Bridal Studio (`/bridal`) ★

**Page goal:** Highest-value conversion — bridal package inquiries.  
**Theme rhythm:** Dark hero → Accent → Light → Light → Light → Light (form) → Dark

---

### Section 1 — Hero

**Anchor:** — (top)  
**Theme:** Dark (full-screen)

#### Purpose
Immediate emotional impact for brides. Offer two clear paths: explore packages or inquire directly.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│                                                                            │
│  ★ BRIDAL STUDIO                                                           │
│  Where dreams become I do                                                    │
│  Bespoke bridal makeup, hair, and draping for your perfect day.            │
│                                                                            │
│  [ View Packages ]    [ Request Consultation ]                               │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘
```

#### Content

| Element | Copy |
|---------|------|
| Overline | ★ BRIDAL STUDIO |
| Headline | Where dreams become I do |
| Subtext | Bespoke bridal makeup, hair, and draping for your perfect day. |
| Background | Bridal portrait — warm, emotional, golden tones |

#### CTA

| Button | Type | Action |
|--------|------|--------|
| View Packages | Secondary | Smooth scroll to `#packages` |
| Request Consultation | Primary | Smooth scroll to `#inquiry` |

#### Mobile Layout

- Full-screen hero, centered copy
- Stacked full-width CTAs
- Header solid black (not transparent)

---

### Section 2 — Bridal Packages

**Anchor:** `#packages`  
**Theme:** Accent (dark)

#### Purpose
Present tiered packages for comparison. Enable package-specific inquiry pre-selection.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         BRIDAL PACKAGES                                    │
│              Choose the experience that fits your day                       │
│                                                                            │
│  ┌──────────────┐  ┌──────────────────┐  ┌──────────────┐                 │
│  │  ESSENTIAL   │  │ ★ SIGNATURE      │  │    LUXE      │                 │
│  │              │  │  MOST POPULAR    │  │              │                 │
│  │  • Makeup    │  │  • Makeup        │  │  • Makeup    │                 │
│  │  • Hair      │  │  • Hair          │  │  • Hair      │                 │
│  │  • Draping   │  │  • Draping       │  │  • Draping   │                 │
│  │              │  │  • Trial session │  │  • 2 Trials  │                 │
│  │  from ₹XX,XXX│  │  from ₹XX,XXX   │  │  • Home svc  │                 │
│  │              │  │                  │  │  from ₹XX,XXX│                 │
│  │[ Enquire ]   │  │ [ Enquire ]      │  │ [ Enquire ]  │                 │
│  └──────────────┘  └──────────────────┘  └──────────────┘                 │
└────────────────────────────────────────────────────────────────────────────┘
```

- 3-column package cards
- Middle card featured: gold border + "Most Popular" badge
- Playfair price typography, gold

#### Content

| Package | Inclusions | Starting Price |
|---------|------------|----------------|
| Essential | Bridal makeup, hair styling, saree draping | from ₹XX,XXX |
| Signature ★ | Essential + trial session | from ₹XX,XXX |
| Luxe | Signature + 2 trials + home service | from ₹XX,XXX |

#### CTA

| Button | Action |
|--------|--------|
| Enquire About This Package | Scroll to `#inquiry` with package pre-selected in dropdown |

#### Mobile Layout

- Vertical stack with Signature card first (featured on top)
- Full-width Enquire buttons
- Horizontal scroll alternative: swipe between 3 cards with snap

---

### Section 3 — Portfolio Gallery

**Anchor:** `#portfolio`  
**Theme:** Light

#### Purpose
Visual proof of bridal expertise. Build confidence before form submission.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         BRIDAL PORTFOLIO                                     │
│              Real brides, real transformations                               │
│                                                                            │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐                               │
│  │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│                               │
│  └────────┘ └────────┘ └────────┘ └────────┘                               │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐                               │
│  │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│                               │
│  └────────┘ └────────┘ └────────┘ └────────┘                               │
│                                                                            │
│                    View Full Bridal Gallery →                              │
└────────────────────────────────────────────────────────────────────────────┘
```

- 4×2 grid, 3:4 portrait images
- Click opens lightbox

#### Content

- 8 curated bridal portfolio images

#### CTA

| Link | Destination |
|------|-------------|
| View Full Bridal Gallery | `/gallery/bridal` |

#### Mobile Layout

- 2-column grid
- Tap opens fullscreen lightbox with swipe

---

### Section 4 — Before & After

**Anchor:** `#before-after`  
**Theme:** Light

#### Purpose
Demonstrate transformation capability with interactive proof.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         BEFORE & AFTER                                     │
│                                                                            │
│  ┌─────────────────────────────┐  ┌─────────────────────────────┐         │
│  │ Before │ After              │  │ Before │ After              │         │
│  │▓▓▓▓▓▓▓▓│▓▓▓▓▓▓▓▓             │  │▓▓▓▓▓▓▓▓│▓▓▓▓▓▓▓▓             │         │
│  │  ← drag handle →           │  │  ← drag handle →           │         │
│  └─────────────────────────────┘  └─────────────────────────────┘         │
└────────────────────────────────────────────────────────────────────────────┘
```

- 2 side-by-side before/after sliders
- Gold vertical drag handle
- Labels: BEFORE / AFTER

#### Content

- 2 bridal transformation pairs

#### CTA

None — visual proof only.

#### Mobile Layout

- Single slider, full-width
- Second slider below after scroll
- Touch drag to reveal

---

### Section 5 — FAQs

**Anchor:** `#faqs`  
**Theme:** Light

#### Purpose
Address common objections and reduce inquiry friction (pricing, trials, timing).

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         FREQUENTLY ASKED QUESTIONS                           │
│                                                                            │
│  + Do you offer bridal trial sessions?                                     │
│  ─────────────────────────────────────────────────────────────────────     │
│  + How far in advance should I book?                                       │
│  ─────────────────────────────────────────────────────────────────────     │
│  + Do you provide home service on wedding day?                               │
│  ─────────────────────────────────────────────────────────────────────     │
│  + What products do you use for bridal makeup?                               │
│  ─────────────────────────────────────────────────────────────────────     │
│  + Can I customize a package?                                               │
└────────────────────────────────────────────────────────────────────────────┘
```

- Accordion, one question open at a time
- Playfair question text, Inter answer body

#### Content

| # | Question | Answer Topic |
|---|----------|--------------|
| 1 | Do you offer bridal trial sessions? | Signature & Luxe include trials |
| 2 | How far in advance should I book? | 3–6 months recommended |
| 3 | Do you provide home service? | Luxe package, location details |
| 4 | What products do you use? | Premium international brands |
| 5 | Can I customize a package? | Yes, consultation required |

#### CTA

None inline. Last FAQ answer can link to `#inquiry`.

#### Mobile Layout

- Full-width accordion items
- 48px tap target on question row

---

### Section 6 — Bridal Inquiry Form

**Anchor:** `#inquiry`  
**Theme:** Light (elevated white form card on ivory)

#### Purpose
Primary conversion point. Capture high-intent bridal leads.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         REQUEST A BRIDAL CONSULTATION                      │
│         Our bridal coordinator will contact you within 24 hours.           │
│                                                                            │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │  Name *              [                              ]                │  │
│  │  Phone *             [                              ]                │  │
│  │  Email               [                              ]                │  │
│  │  Wedding Date *      [  📅 date picker              ]                │  │
│  │  Package Interest *  [  Essential ▾                  ]                │  │
│  │  Event Type          [  Wedding ▾                    ]                │  │
│  │  Message               [                            ]                │  │
│  │                        [                            ]                │  │
│  │                                                                      │  │
│  │  [ Request Bridal Consultation ]                                     │  │
│  │  We'll confirm via WhatsApp or phone.                                │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
│                                                                            │
│  Prefer to chat? [ WhatsApp Us ]                                           │
└────────────────────────────────────────────────────────────────────────────┘
```

- Centered form card, max-width 560px
- 20px field spacing

#### Content

| Field | Required |
|-------|----------|
| Name | Yes |
| Phone | Yes |
| Email | No |
| Wedding Date | Yes |
| Package Interest | Yes — Essential / Signature / Luxe / Not Sure |
| Event Type | No — Wedding / Engagement / Reception / Other |
| Message | No |

#### CTA

| Button | Action |
|--------|--------|
| Request Bridal Consultation | Submit form → success panel |
| WhatsApp Us | WhatsApp deep link with pre-filled bridal message |

#### Mobile Layout

- Form full-width, 20px page padding
- Submit button sticky above keyboard when focused
- WhatsApp link below form as text link

---

### Section 7 — Testimonials Strip

**Theme:** Dark

- 2–3 bridal-specific testimonial cards
- CTA: Read All Reviews → `/reviews`

---

### Section 8 — Footer CTA Band + Footer

Standard dual CTA. Emphasize bridal on this page.

---

## 6. Gallery (`/gallery`)

**Page goal:** Visual portfolio browsing with category filtering.  
**URL:** `/gallery` and `/gallery/{category}`

---

### Section 1 — Page Hero

**Theme:** Dark (compact)

#### Purpose
Set context for portfolio browsing.

#### Layout

```
Home › Gallery

OUR GALLERY
A showcase of artistry and transformation
```

#### Content

| Element | Copy |
|---------|------|
| Breadcrumb | Home › Gallery (› {Category} when filtered) |
| Headline | Our Gallery |
| Subtext | A showcase of artistry, transformation, and the Luxe Studio experience. |

#### CTA

None.

#### Mobile Layout

- Compact hero, 30vh

---

### Section 2 — Category Filter Bar

**Anchor:** —  
**Theme:** Light (sticky below header on scroll)

#### Purpose
Allow filtering by work type without leaving the page.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│  [ All ]  [ Hair ]  [ Makeup ]  [ Bridal ]  [ Interior ]                  │
│    ──                                                                      │
│   active underline (gold)                                                  │
└────────────────────────────────────────────────────────────────────────────┘
```

- Horizontal pill/underline tabs
- URL syncs: `/gallery/bridal` etc.
- Active tab: gold underline

#### Content

| Tab | Filter |
|-----|--------|
| All | Show all images |
| Hair | Hair transformations |
| Makeup | Party & engagement looks |
| Bridal | Bridal transformations |
| Interior | Salon space |

#### CTA

Tabs are navigation — update grid content in place.

#### Mobile Layout

- Horizontal scroll tabs, snap to center
- 4 tabs visible, swipe for 5th

---

### Section 3 — Image Grid

**Theme:** Light

#### Purpose
Primary content — browsable portfolio with lightbox detail view.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐                               │
│  │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│                               │
│  └────────┘ └────────┘ └────────┘ └────────┘                               │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐                               │
│  │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│                               │
│  └────────┘ └────────┘ └────────┘ └────────┘                               │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐                               │
│  │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│ │▓▓▓▓▓▓▓▓│                               │
│  └────────┘ └────────┘ └────────┘ └────────┘                               │
│                                                                            │
│                    [ Load More ]  (if > 12 images)                           │
└────────────────────────────────────────────────────────────────────────────┘
```

- 4-column grid (desktop), 3:4 portrait
- Hover: scale 1.03 + category label
- Click: lightbox with prev/next

#### Content

- 12+ images per view, lazy loaded
- Alt text: descriptive (e.g. "Bridal makeup — gold smokey eye")

#### CTA

| Action | Result |
|--------|--------|
| Image click | Open lightbox |
| Load More | Append next 12 images |

#### Mobile Layout

- 2-column grid, 8px gap
- Lightbox fullscreen with swipe
- Load More full-width button

---

### Section 4 — Bridal Spotlight (Bridal category only)

**Theme:** Accent

```
★ Love what you see? Book a bridal consultation.
[ Request Consultation ]  →  /bridal#inquiry
```

---

### Section 5 — Footer CTA Band + Footer

---

## 7. Reviews (`/reviews`)

**Page goal:** Comprehensive social proof to overcome booking hesitation.

---

### Section 1 — Page Hero

**Theme:** Dark

```
Home › Reviews

CLIENT REVIEWS
Trusted by hundreds of happy clients
```

---

### Section 2 — Review Aggregate

**Theme:** Light

#### Purpose
Lead with overall rating for immediate trust signal.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                                                                            │
│         ★★★★★  4.9                                                         │
│         Based on 150+ Google reviews                                       │
│                                                                            │
│         [ Google logo ]  [ View on Google Maps ]                           │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘
```

- Centered aggregate block
- Large gold stars, Playfair rating number

#### Content

- Aggregate rating (e.g. 4.9)
- Total review count
- Google attribution

#### CTA

| Link | Destination |
|------|-------------|
| View on Google Maps | Google Business Profile (external) |

#### Mobile Layout

- Centered, stacked
- Rating 48px

---

### Section 3 — Google Reviews

**Theme:** Light (white cards)

#### Purpose
Display authentic third-party reviews.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│  GOOGLE REVIEWS                                                            │
│                                                                            │
│  ┌─────────────────────────────┐  ┌─────────────────────────────┐         │
│  │ ★★★★★  Google               │  │ ★★★★★  Google               │         │
│  │ "Review text..."            │  │ "Review text..."            │         │
│  │ — Author · 2 weeks ago      │  │ — Author · 1 month ago      │         │
│  └─────────────────────────────┘  └─────────────────────────────┘         │
│  ┌─────────────────────────────┐  ┌─────────────────────────────┐         │
│  │ ...                         │  │ ...                         │         │
│  └─────────────────────────────┘  └─────────────────────────────┘         │
└────────────────────────────────────────────────────────────────────────────┘
```

- 2-column review card grid
- 6–8 reviews visible, load more optional

#### Content (per card)

| Field | Source |
|-------|--------|
| Rating | Google |
| Text | Review body |
| Author | First name + initial |
| Date | Relative (e.g. 2 weeks ago) |
| Source badge | Google icon |

#### CTA

None per card.

#### Mobile Layout

- Single column stack

---

### Section 4 — Client Testimonials

**Theme:** Dark

#### Purpose
Showcase curated testimonials with photos for emotional connection.

#### Layout

- 3-column testimonial cards (same as Home Section 7)
- Section headline: "Stories from our clients"

#### Content

- 6+ testimonial cards with photo, quote, rating, name, service

#### CTA

None.

#### Mobile Layout

- Horizontal swipe carousel (user-initiated)

---

### Section 5 — Bridal Spotlight

**Theme:** Accent

```
★ Planning your wedding? See why brides choose Luxe Studio.
[ Visit Bridal Studio ]  →  /bridal
```

---

### Section 6 — Top Reviewed Services

**Theme:** Light

#### Purpose
Route convinced visitors directly to high-performing services.

#### Layout

```
┌────────────────────────────────────────────────────────────────────────────┐
│  MOST LOVED SERVICES                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                     │
│  │ Bridal Makeup│  │ Keratin      │  │ Hair Spa     │                     │
│  │ ★★★★★       │  │ ★★★★★       │  │ ★★★★★       │                     │
│  │ [ Book ]     │  │ [ Book ]     │  │ [ Book ]     │                     │
│  └──────────────┘  └──────────────┘  └──────────────┘                     │
└────────────────────────────────────────────────────────────────────────────┘
```

#### CTA

| Button | Destination |
|--------|-------------|
| Book (each) | `/book-appointment?service={slug}` |

---

### Section 7 — Footer CTA Band + Footer

---

## 8. Contact (`/contact`)

**Page goal:** Provide location, hours, and direct outreach channels.

---

### Section 1 — Page Hero

**Theme:** Dark

```
Home › Contact

CONTACT US
We'd love to hear from you
```

---

### Section 2 — Contact Info + Form

**Theme:** Light

#### Purpose
Split layout: contact details for quick action, form for detailed inquiries.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│  ┌─────────────────────────┐    ┌─────────────────────────────────────┐   │
│  │  GET IN TOUCH           │    │  SEND US A MESSAGE                  │   │
│  │                         │    │                                     │   │
│  │  📍 Address             │    │  Name *        [              ]     │   │
│  │  Full salon address     │    │  Phone *       [              ]     │   │
│  │                         │    │  Email         [              ]     │   │
│  │  📞 Phone               │    │  Service *     [  Select ▾   ]     │   │
│  │  +91 XXXXX XXXXX        │    │  Message       [              ]     │   │
│  │                         │    │                [              ]     │   │
│  │  ✉️ Email               │    │                                     │   │
│  │  hello@luxestudio.com   │    │  [ Send Message ]                   │   │
│  │                         │    │                                     │   │
│  │  🕐 Business Hours      │    └─────────────────────────────────────┘   │
│  │  Mon–Sat: 10am – 8pm    │                                               │
│  │  Sunday: 10am – 6pm     │                                               │
│  │                         │                                               │
│  │  [ WhatsApp Us ]        │                                               │
│  └─────────────────────────┘                                               │
└────────────────────────────────────────────────────────────────────────────┘
```

- 40/60 split: info left, form right
- NAP with schema markup
- Phone and email are tap-to-call / mailto

#### Content — Contact Info

| Field | Value |
|-------|-------|
| Address | Full street address, city, pin code |
| Phone | +91 XXXXX XXXXX |
| Email | hello@luxestudio.com |
| Hours | Mon–Sat 10am–8pm, Sun 10am–6pm |

#### Content — Form Fields

| Field | Required |
|-------|----------|
| Name | Yes |
| Phone | Yes |
| Email | No |
| Service Interest | Yes — dropdown of categories/services |
| Message | No |

#### CTA

| Button | Action |
|--------|--------|
| WhatsApp Us | WhatsApp deep link |
| Send Message | Submit contact form |

#### Mobile Layout

- Contact info stacked on top (tap-to-call prominent)
- Form full-width below
- WhatsApp button full-width, green accent

---

### Section 3 — Map

**Anchor:** `#map`  
**Theme:** Light

#### Purpose
Help visitors find the salon physically.

#### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────────────────┐
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │                                                                      │  │
│  │                    [ Google Maps Embed ]                             │  │
│  │                         📍 Salon pin                                │  │
│  │                                                                      │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
│                                                                            │
│  [ Get Directions ]  →  Google Maps external                               │
└────────────────────────────────────────────────────────────────────────────┘
```

- Full-width map, 400px height
- Rounded corners (12px)
- Responsive iframe

#### Content

- Embedded Google Map with salon location pin

#### CTA

| Button | Destination |
|--------|-------------|
| Get Directions | Google Maps directions (external) |

#### Mobile Layout

- Map full-width, 300px height
- Get Directions full-width button below

---

### Section 4 — Quick Links

**Theme:** Light

- 3 inline links: Book Appointment · Bridal Studio · View Services

---

### Section 5 — Footer CTA Band + Footer

Contact page footer — NAP in footer must match Section 2 exactly.

---

## 9. Page Summary Matrix

| Page | Sections | Primary CTA | Secondary CTA |
|------|----------|-------------|---------------|
| Home | 10 | Book Appointment | Bridal Consultation |
| About | 9 | Explore Services | View Gallery |
| Services Hub | 6 | Category explore | Bridal Studio |
| Service Category | 6 | Book (per service) | Learn More |
| Service Detail | 6 | Book This Service | Related services |
| Bridal Studio | 8 | Request Consultation | View Packages |
| Gallery | 5 | Lightbox browse | Bridal Spotlight |
| Reviews | 7 | Book (top services) | Bridal Studio |
| Contact | 5 | Send Message / WhatsApp | Get Directions |

---

## 10. Responsive Breakpoints Reference

| Breakpoint | Layout Changes |
|------------|----------------|
| < 768px (mobile) | Single column, stacked CTAs, sticky bars, drawer nav, 2-col grids max |
| 768–1023px (tablet) | 2-column grids, condensed hero, horizontal scroll for tabs |
| ≥ 1024px (desktop) | Full multi-column layouts, mega-menu, 3–4 col grids |

---

## 11. Design Handoff Notes

1. All wireframes use the [Design System](./DesignSystem.md) tokens — no one-off spacing or colors.
2. Component mapping: see [Components.md](./Components.md) for build references per section.
3. User flow validation: see [UserFlows.md](./UserFlows.md) for booking, bridal, discovery, and Instagram paths.
4. ASCII wireframes represent **content hierarchy and layout intent** — final visual design adds photography, refined typography, and micro-interactions.
5. Every page must reach Book Appointment and Bridal Studio within 1 click via header, footer, or sticky bar.

---

*These wireframes are the UX design reference for UI mockups and frontend implementation.*

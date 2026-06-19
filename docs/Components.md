# Luxe Studio Salon & Spa — Component Inventory

**Document Owner:** Design / Engineering  
**Version:** 1.0  
**Sources:** [ClientRequirements.md](./ClientRequirements.md) · [Sitemap.md](./Sitemap.md) · [DesignSystem.md](./DesignSystem.md) · [UserFlows.md](./UserFlows.md)  
**Last Updated:** June 2026

---

## 1. Purpose

This document lists every UI component required to build the Luxe Studio website. Components are grouped by responsibility, tagged with usage context, and ordered by recommended build priority.

**Total components:** 98

---

## 2. Component Index

| Group | Count |
|-------|-------|
| [Layout](#3-layout) | 14 |
| [UI](#4-ui) | 28 |
| [Forms](#5-forms) | 16 |
| [Sections](#6-sections) | 28 |
| [Business Components](#7-business-components) | 22 |

---

## 3. Layout

Structural components that define page shells, regions, and global chrome. Present on most or all pages.

| # | Component | Description | Key Variants | Used On |
|---|-----------|-------------|--------------|---------|
| L01 | **AppShell** | Root layout wrapping header, main content, footer, and global overlays | Default | All pages |
| L02 | **PageContainer** | Max-width content wrapper (1200px) with responsive horizontal padding | Default, Narrow (720px text) | All content pages |
| L03 | **Section** | Themed full-width section wrapper with vertical padding | `light`, `dark`, `accent`, `elevated` | All section-based pages |
| L04 | **Grid** | Responsive column grid for cards and content blocks | 2-col, 3-col, 4-col | Services, Gallery, About, Footer |
| L05 | **Stack** | Vertical spacing utility for grouped content | Tight (16px), Default (24px), Loose (40px) | Forms, cards, sections |
| L06 | **Header** | Global top navigation bar | Desktop (transparent → solid on scroll), Mobile (fixed black) | All pages |
| L07 | **ServicesMegaMenu** | Desktop dropdown with 4 categories and quick service links | Open, Closed | Desktop header |
| L08 | **MobileNavDrawer** | Slide-in navigation panel with accordion services list | Open, Closed | Mobile header |
| L09 | **Footer** | 4-column site footer with brand, explore, services, and contact columns | Default | All pages |
| L10 | **FooterCTABand** | Pre-footer conversion strip with headline and dual CTAs | Default | Home, Services, Gallery, About |
| L11 | **StickyMobileBar** | Fixed bottom bar with Book + WhatsApp actions | Visible (after scroll), Hidden | All pages except booking flow |
| L12 | **Breadcrumbs** | Hierarchical page trail with schema markup | Full (desktop), Collapsed parent (mobile) | All pages below Tier 1 |
| L13 | **PageHero** | Inner-page hero banner (non-fullscreen) with title, overline, optional image | Light, Dark | About, Services, Gallery, Reviews, Contact, Legal |
| L14 | **BookingLayout** | Stripped layout for booking flow — no sticky bar, minimal distractions | Step 1, Step 2, Step 3, Confirmation | `/book-appointment` |

---

## 4. UI

Atomic and molecular UI primitives. Reusable building blocks with no business logic.

| # | Component | Description | Key Variants | Used In |
|---|-----------|-------------|--------------|---------|
| U01 | **Button** | Primary action control | Primary (gold), Secondary (outline), Ghost, Icon, Large, Disabled, Loading | Global |
| U02 | **Link** | Styled text link with hover underline | Default, Gold (on dark), Muted | Body copy, breadcrumbs, footer |
| U03 | **Logo** | Brand mark linking to home | Default, Monochrome (footer) | Header, Footer, Drawer |
| U04 | **Heading** | Typography component for display and heading levels | Display XL–SM, H2–H4 | All sections |
| U05 | **Text** | Body copy with size and color tokens | Body LG/MD/SM, Muted, Accent | All sections |
| U06 | **Overline** | Uppercase label above section headlines | Gold, Muted | Section headers, cards |
| U07 | **Badge** | Small status or category label | Gold, Muted, Dark | Bridal ★, duration, featured |
| U08 | **Avatar** | Circular client or team photo | 48px, 64px, 80px | Testimonials, team, reviews |
| U09 | **Icon** | Outlined stroke icon (Lucide / Phosphor) | 20px inline, 24px standalone, 28px FAB | Global |
| U10 | **Image** | Optimized responsive image with lazy load and blur placeholder | Hero, Card, Gallery, Avatar crop | Global |
| U11 | **Divider** | Horizontal rule for section or list separation | Light, Dark (on dark bg) | Footer, accordion, forms |
| U12 | **Price** | Formatted starting price display | Default ("from ₹X"), Large (package) | Service cards, detail pages |
| U13 | **StarRating** | Visual star rating display | Read-only (1–5), With count | Testimonials, reviews, Google |
| U14 | **DurationTag** | Service duration indicator with clock icon | Default | Service cards, booking summary |
| U15 | **SocialIconLink** | Social platform icon button | Instagram, Facebook, Google Business | Footer, bridal success |
| U16 | **Modal** | Centered overlay dialog | Default, Fullscreen (mobile lightbox) | Gallery lightbox, confirmations |
| U17 | **DrawerOverlay** | Semi-transparent backdrop behind drawers | Default | Mobile nav, WhatsApp menu |
| U18 | **Lightbox** | Full-screen image viewer with swipe navigation | Single, Gallery (prev/next) | Gallery pages |
| U19 | **Toast** | Transient notification message | Success, Error | Form submissions, booking errors |
| U20 | **Skeleton** | Loading placeholder with shimmer animation | Text, Card, Image | Images, Instagram feed, reviews |
| U21 | **Spinner** | Inline loading indicator for buttons and forms | Small, Default | Form submit, slot refresh |
| U22 | **Accordion** | Expandable content container | Single item, Group | FAQ section |
| U23 | **AccordionItem** | Individual FAQ question/answer pair | Open, Closed | Bridal FAQs |
| U24 | **Tabs** | Horizontal tab selector | Underline (category), Pill (gallery filter) | Booking service categories, gallery |
| U25 | **TabPanel** | Content area tied to active tab | Default | Booking, gallery filters |
| U26 | **Carousel** | User-initiated horizontal scroll for testimonials or gallery | Manual arrows, Dot indicators | Testimonials (optional), gallery mobile |
| U27 | **ScrollIndicator** | Animated gold line at hero bottom encouraging scroll | Default | Home hero, bridal hero |
| U28 | **BackToTop** | Floating button appearing after 2 viewport scrolls | Default | All long pages |

---

## 5. Forms

Input components and form compositions for booking, inquiries, and contact.

| # | Component | Description | Key Variants | Used In |
|---|-----------|-------------|--------------|---------|
| F01 | **Form** | Form wrapper with validation state and submit handling | Default | All forms |
| F02 | **FormField** | Label + input + error message group | Default, Required, Error, Disabled | All forms |
| F03 | **Input** | Single-line text input | Text, Email, Tel | Contact, booking, bridal |
| F04 | **Textarea** | Multi-line text input | Default | Contact, bridal, booking notes |
| F05 | **Select** | Custom dropdown select | Default, With groups (service categories) | Bridal package, contact service interest |
| F06 | **DatePicker** | Calendar date selector | Single date, Disabled past dates, Closed days greyed | Bridal inquiry, booking Step 2 |
| F07 | **TimeSlotGrid** | Grid of selectable appointment time buttons | Available, Selected, Unavailable | Booking Step 2 |
| F08 | **Checkbox** | Boolean toggle with label | Checked, Unchecked, Disabled | Legal consent (if needed) |
| F09 | **Radio** | Single-select option within a group | Selected, Unselected | Service selection (alternative to cards) |
| F10 | **PhoneInput** | Phone number field with 10-digit Indian validation | Default, Error | All forms |
| F11 | **FormLabel** | Uppercase field label | Default, Required (*) | All form fields |
| F12 | **FormError** | Inline validation error message | Field-level, Form-level | All forms |
| F13 | **FormSuccess** | Inline or panel success confirmation | Inline (bridal), Full-page (booking) | Post-submission states |
| F14 | **PrivacyNote** | Small text below forms about data usage | Default | Booking, contact, bridal |
| F15 | **BookingStepIndicator** | 3-step progress bar (Service → Date → Details) | Step 1 active, Step 2, Step 3, Complete | Booking flow |
| F16 | **SubmitButton** | Form submit button with loading state | Default, Loading, Disabled, Success | All forms |

---

## 6. Sections

Full-width page sections composed of layout + UI + business components. Mapped to page content from requirements.

| # | Component | Description | Key Variants | Used On |
|---|-----------|-------------|--------------|---------|
| S01 | **HeroSection** | Full-screen hero with image/video, headline, dual CTAs | Home, Bridal | `/`, `/bridal` |
| S02 | **PageHeaderSection** | Compact page intro with overline, title, and lead text | Light, Dark | Inner pages |
| S03 | **ServicesOverviewSection** | 4 category cards previewing Hair, Skin, Makeup, Spa | Home variant (preview), Hub variant (full) | `/`, `/services` |
| S04 | **CategoryGridSection** | Grid of service category cards with intro copy | Default | `/services` |
| S05 | **ServiceListSection** | Grid of service cards within a category | Per category (Hair, Skin, Makeup, Spa) | `/services/{category}` |
| S06 | **ServiceDetailSection** | Full service description, benefits, duration, and price | Per service (×13) | `/services/{cat}/{service}` |
| S07 | **AboutSalonSection** | Salon story with image and narrative text | Home (teaser), About (full) | `/`, `/about` |
| S08 | **WhyChooseUsSection** | 4-column USP feature grid | Home, About, Services hub | `/`, `/about`, `/services` |
| S09 | **FeatureCard** | Single USP item — icon, title, description | Certified, Products, Hygiene, Personalized | Why Choose Us |
| S10 | **BridalHighlightSection** | Home page bridal teaser with imagery and consultation CTA | Default | `/` |
| S11 | **BridalPackagesSection** | Tiered bridal package cards with pricing | Default | `/bridal` |
| S12 | **BridalPortfolioSection** | Curated bridal work gallery grid | Default | `/bridal` |
| S13 | **BeforeAfterSection** | Transformation slider/grid with before/after pairs | Default | `/bridal` |
| S14 | **FAQSection** | Accordion group of bridal or general questions | Bridal | `/bridal` |
| S15 | **GalleryGridSection** | Filterable image grid with category tabs | All, Hair, Makeup, Bridal, Interior | `/gallery`, `/gallery/{cat}` |
| S16 | **GalleryPreviewSection** | Horizontal strip of 4–6 images linking to full gallery | Per category variant | Home, service detail, about |
| S17 | **GalleryFilterBar** | Category filter tabs for gallery page | Tab, URL-synced | `/gallery` |
| S18 | **TestimonialsSection** | Grid or carousel of client testimonial cards | Home (3 cards), Reviews (full) | `/`, `/reviews`, `/bridal` |
| S19 | **InstagramFeedSection** | Auto-updating grid of latest Instagram posts | Default | `/` |
| S20 | **ReviewsSection** | Combined Google reviews and client testimonials | Default | `/reviews` |
| S21 | **FounderMessageSection** | Founder photo, quote, and signature | Default | `/about` |
| S22 | **TeamSection** | Grid of team member cards with roles | Default | `/about` |
| S23 | **CertificationsSection** | Grid of certification badges and logos | Default | `/about` |
| S24 | **AwardsSection** | List or grid of awards and recognitions | Default | `/about` |
| S25 | **SalonEnvironmentSection** | Interior photography gallery showcasing space | Default | `/about` |
| S26 | **ContactInfoSection** | Address, phone, email, hours in structured layout | Default | `/contact` |
| S27 | **MapSection** | Embedded Google Maps with salon pin | Default | `/contact` |
| S28 | **CTASection** | Full-width conversion band with headline and buttons | Book, Bridal, Dual | Home (final), pre-footer, service pages |

---

## 7. Business Components

Domain-specific components tied to salon operations, conversions, and integrations.

| # | Component | Description | Key Variants | Used On |
|---|-----------|-------------|--------------|---------|
| B01 | **ServiceCard** | Card showing service name, description, duration, price, and book link | Default, Selected (booking), Compact | Services pages, booking Step 1 |
| B02 | **ServiceCategoryCard** | Large card representing a service category (Hair, Skin, etc.) | Default | Home, Services hub |
| B03 | **ServiceMeta** | Inline group of duration, price, and benefits list | Default | Service detail page |
| B04 | **ServiceSelectionPanel** | Booking Step 1 — category tabs + selectable service cards | With pre-selection | `/book-appointment` |
| B05 | **BridalPackageCard** | Tiered package card with inclusions, price, and enquire CTA | Essential, Signature, Luxe (featured) | `/bridal` |
| B06 | **TestimonialCard** | Client photo, star rating, quote, and name | Default, Compact | Home, reviews, service detail |
| B07 | **GoogleReviewCard** | Google-sourced review with rating, text, author, and date | Default | `/reviews` |
| B08 | **ReviewAggregate** | Combined star rating with total review count | Google, Internal | `/reviews`, service detail |
| B09 | **TeamMemberCard** | Staff photo, name, role, and optional specialty | Default | `/about` |
| B10 | **CertificationBadge** | Certification logo with name and issuing body | Default | `/about` |
| B11 | **AwardItem** | Award name, year, and issuing organization | Default | `/about` |
| B12 | **BookingSummaryCard** | Pinned summary of selected service, date, and time | Step 2, Step 3, Confirmation | Booking flow |
| B13 | **BookingConfirmation** | Success panel with appointment details and next actions | Default | `/book-appointment/confirmation` |
| B14 | **BridalInquiryForm** | Bridal-specific form with wedding date and package fields | Default, With package pre-select | `/bridal#inquiry` |
| B15 | **ContactForm** | General contact form with service interest dropdown | Default | `/contact` |
| B16 | **AppointmentBookingWizard** | Multi-step booking orchestrator (Steps 1–3 + submit) | Step 1, 2, 3 | `/book-appointment` |
| B17 | **WhatsAppFAB** | Floating WhatsApp button with quick actions menu | Collapsed, Menu open | Global |
| B18 | **WhatsAppQuickAction** | Individual menu item in WhatsApp FAB (Book, Bridal, General) | Book, Bridal, General | WhatsApp FAB |
| B19 | **GoogleMapsEmbed** | Responsive iframe wrapper for Google Maps | Default | `/contact` |
| B20 | **InstagramFeedWidget** | API-driven grid of latest Instagram posts | Loading, Loaded, Error | Home Instagram section |
| B21 | **NAPBlock** | Structured Name, Address, Phone display with schema markup | Footer, Contact | Footer, `/contact` |
| B22 | **StickyServiceBar** | Mobile-only sticky bar showing service name, price, and book CTA | Default | Service detail pages |

---

## 8. Reusable Content Modules

Cross-page modules defined in the sitemap internal linking strategy. These compose existing section and business components.

| Module | Composed Of | Appears On |
|--------|-------------|------------|
| **BridalSpotlight** | Section (accent) + text + Button + Image | Home, Makeup category, Bridal gallery, Reviews |
| **RelatedServices** | Section (light) + ServiceCard × 2–3 | All service detail pages |
| **GalleryStrip** | GalleryPreviewSection | Service detail, category, About |
| **BookCTABanner** | CTASection (dual) | All pages except booking flow |
| **BridalPromptBanner** | Badge + Text + Link | Booking Step 1 (Bridal Makeup selected) |
| **BusinessHoursTable** | Text + structured hours rows | Contact, Footer, Confirmation |
| **LegalContent** | PageHeaderSection + Text (prose) | Privacy, Terms |

---

## 9. Component-to-Page Matrix

Which pages require which section-level components.

| Section / Module | Home | About | Services | Service Detail | Bridal | Gallery | Reviews | Contact | Book | Legal |
|------------------|:----:|:-----:|:--------:|:--------------:|:------:|:-------:|:-------:|:-------:|:----:|:-----:|
| S01 HeroSection | ✓ | | | | ✓ | | | | | |
| S03 ServicesOverview | ✓ | | ✓ | | | | | | | |
| S05 ServiceList | | | ✓ | | | | | | | |
| S06 ServiceDetail | | | | ✓ | | | | | | |
| S07 AboutSalon | ✓ | ✓ | | | | | | | | |
| S08 WhyChooseUs | ✓ | ✓ | ✓ | | | | | | | |
| S10 BridalHighlight | ✓ | | | | | | | | | |
| S11 BridalPackages | | | | | ✓ | | | | | |
| S12 BridalPortfolio | | | | | ✓ | | | | | |
| S13 BeforeAfter | | | | | ✓ | | | | | |
| S14 FAQ | | | | | ✓ | | | | | |
| S15 GalleryGrid | | | | | | ✓ | | | | |
| S16 GalleryPreview | ✓ | ✓ | ✓ | ✓ | | | | | | |
| S18 Testimonials | ✓ | | | ✓ | ✓ | | ✓ | | | |
| S19 InstagramFeed | ✓ | | | | | | | | | |
| S20 ReviewsSection | | | | | | | ✓ | | | |
| S21 FounderMessage | | ✓ | | | | | | | | |
| S22 TeamSection | | ✓ | | | | | | | | |
| S23 Certifications | | ✓ | | | | | | | | |
| S24 Awards | | ✓ | | | | | | | | |
| S25 SalonEnvironment | | ✓ | | | | | | | | |
| S26 ContactInfo | | | | | | | | ✓ | | |
| S27 MapSection | | | | | | | | ✓ | | |
| S28 CTASection | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | | |
| BridalSpotlight | | | ✓ | | | ✓ | ✓ | | | |
| RelatedServices | | | | ✓ | | | | | | |
| BookCTABanner | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | | |
| B14 BridalInquiryForm | | | | | ✓ | | | | | |
| B15 ContactForm | | | | | | | | ✓ | | |
| B16 BookingWizard | | | | | | | | | ✓ | |

---

## 10. Build Priority

Recommended implementation order aligned with conversion goals and dependencies.

### Phase 1 — Foundation (Week 1)

| Priority | Components |
|----------|------------|
| P0 | L01 AppShell, L06 Header, L08 MobileNavDrawer, L09 Footer, L03 Section, L02 PageContainer |
| P0 | U01 Button, U04 Heading, U05 Text, U03 Logo, U07 Badge, U10 Image |
| P0 | F01 Form, F02 FormField, F03 Input, F04 Textarea, F11 FormLabel, F12 FormError, F16 SubmitButton |

### Phase 2 — Core Conversion (Week 2)

| Priority | Components |
|----------|------------|
| P0 | S01 HeroSection, S28 CTASection, L10 FooterCTABand, L11 StickyMobileBar |
| P0 | B01 ServiceCard, B02 ServiceCategoryCard, B16 AppointmentBookingWizard, F15 BookingStepIndicator |
| P0 | F06 DatePicker, F07 TimeSlotGrid, B04 ServiceSelectionPanel, B12 BookingSummaryCard, B13 BookingConfirmation |
| P0 | B17 WhatsAppFAB, B18 WhatsAppQuickAction |

### Phase 3 — Content Pages (Week 3)

| Priority | Components |
|----------|------------|
| P1 | S03 ServicesOverview, S05 ServiceList, S06 ServiceDetail, B03 ServiceMeta, B22 StickyServiceBar |
| P1 | S11–S14 Bridal sections, B05 BridalPackageCard, B14 BridalInquiryForm, F05 Select, F06 DatePicker |
| P1 | S15 GalleryGrid, S17 GalleryFilterBar, U18 Lightbox, S13 BeforeAfterSection |
| P1 | S18 Testimonials, B06 TestimonialCard, B07 GoogleReviewCard, B08 ReviewAggregate |
| P1 | L12 Breadcrumbs, L13 PageHero, U22 Accordion, U23 AccordionItem |

### Phase 4 — Trust & Integrations (Week 4)

| Priority | Components |
|----------|------------|
| P1 | S07–S09 About/Why sections, S21–S25 About subsections, B09–B11 Team/Cert/Award |
| P1 | S26 ContactInfo, S27 MapSection, B15 ContactForm, B19 GoogleMapsEmbed, B21 NAPBlock |
| P1 | S19 InstagramFeed, B20 InstagramFeedWidget |
| P2 | U19 Toast, U20 Skeleton, U28 BackToTop, U26 Carousel, U27 ScrollIndicator |
| P2 | BridalSpotlight, RelatedServices, GalleryStrip, BridalPromptBanner modules |

---

## 11. Component Naming Convention

Use PascalCase for React/Vue components. Prefix layout components with region context.

```
components/
├── layout/
│   ├── AppShell.tsx
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── ...
├── ui/
│   ├── Button.tsx
│   ├── Badge.tsx
│   └── ...
├── forms/
│   ├── Input.tsx
│   ├── DatePicker.tsx
│   └── ...
├── sections/
│   ├── HeroSection.tsx
│   ├── TestimonialsSection.tsx
│   └── ...
└── business/
    ├── ServiceCard.tsx
    ├── BookingWizard.tsx
    └── ...
```

**Props convention:** All components accept `className` for extension. Business components accept typed data props (e.g. `service: Service`). Section components accept optional `variant` and `theme` props.

---

## 12. Dependencies & Integrations

Components requiring third-party services or APIs.

| Component | Integration | Notes |
|-----------|-------------|-------|
| B16 AppointmentBookingWizard | Backend API or form service | Email + WhatsApp admin notification on submit |
| B14 BridalInquiryForm | Backend API or form service | Email + WhatsApp admin notification on submit |
| B15 ContactForm | Backend API or form service | Email notification on submit |
| B19 GoogleMapsEmbed | Google Maps Embed API | Static embed, no API key billing for basic embed |
| B20 InstagramFeedWidget | Instagram Basic Display API or third-party widget | Auto-updating latest posts |
| B07 GoogleReviewCard | Google Places API or manual embed | Ratings display on Reviews page |
| B17 WhatsAppFAB | WhatsApp deep link (`wa.me`) | Pre-filled messages per quick action |
| F06 DatePicker | Internal logic | Closed days config from business hours |
| F07 TimeSlotGrid | Internal logic | Slots generated from business hours |

---

## 13. Accessibility Requirements

All components must meet these minimum standards (from requirements and design system).

| Requirement | Applies To |
|-------------|------------|
| Touch targets ≥ 44×44px | U01 Button, U09 Icon, F07 TimeSlotGrid, L11 StickyMobileBar |
| Visible focus rings | All interactive UI and form components |
| `aria-label` on icon-only buttons | U01 Icon variant, U18 Lightbox close, B17 WhatsAppFAB |
| `aria-expanded` on toggles | U22 Accordion, L07 MegaMenu, L08 Drawer |
| `aria-current="step"` | F15 BookingStepIndicator |
| Form errors linked via `aria-describedby` | F02 FormField, F12 FormError |
| `prefers-reduced-motion` respected | U20 Skeleton, U27 ScrollIndicator, all transitions |
| 16px minimum input font size | F03 Input, F04 Textarea, F05 Select |
| Color contrast WCAG AA | All text/background pairings |

---

## 14. Out of Scope (Phase 1)

These components are **not** required for launch:

| Component | Reason |
|-----------|--------|
| User account / login | Not in requirements |
| Payment / checkout | Not in requirements |
| Live chat widget | WhatsApp replaces this |
| Blog post card / article layout | No blog in Phase 1 |
| Admin dashboard | Separate from public website |
| Cookie consent banner (blocking) | Defer to footer link; no blocking interstitial |
| Search bar | Not in sitemap |
| Multi-language switcher | Single language at launch |
| Gift card purchase | Not in requirements |

---

*This inventory aligns with all project documentation and should be used as the definitive component checklist during UI design, development, and QA.*

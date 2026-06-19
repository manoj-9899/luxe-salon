# Luxe Studio Salon & Spa — Design System

**Document Owner:** Design / UX  
**Version:** 1.0  
**Sources:** [ClientRequirements.md](./ClientRequirements.md) · [Sitemap.md](./Sitemap.md)  
**Last Updated:** June 2026

---

## 1. Design Philosophy

Luxe Studio's visual language draws from luxury hotels, premium spas, high-end fashion houses, and restrained modern product design. The aesthetic is **quiet luxury** — confident, spacious, and refined without ornamentation for its own sake.

### Principles

| Principle | Expression |
|-----------|------------|
| **Restraint** | Fewer elements, more breathing room; every component earns its place |
| **Warmth** | Ivory and gold tones soften the darkness — never cold or clinical |
| **Hierarchy** | Serif headlines command attention; sans-serif body recedes gracefully |
| **Tactility** | Subtle shadows, fine borders, and soft radii suggest material quality |
| **Conversion clarity** | Gold CTAs stand apart; navigation stays understated |

### Avoid

- Bright, saturated, or neon colors
- Template-heavy or generic salon clichés (scissors icons, pink gradients)
- Overcrowded layouts and dense information blocks
- Excessive animation, parallax, or scroll hijacking
- Cartoon illustrations or playful iconography

---

## 2. Colors

### 2.1 Brand Palette

| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| `--color-black` | `#0B0B0B` | 11, 11, 11 | Primary backgrounds, header, footer, hero overlays |
| `--color-ivory` | `#F7F4EE` | 247, 244, 238 | Primary page background, card surfaces on dark sections |
| `--color-gold` | `#C9A86A` | 201, 168, 106 | Primary accent, CTAs, active states, bridal emphasis |
| `--color-champagne` | `#D4B483` | 212, 180, 131 | Hover accents, highlights, decorative lines |
| `--color-white` | `#FFFFFF` | 255, 255, 255 | Text on dark, card backgrounds, input fields |
| `--color-warm-gray-100` | `#EDE9E2` | 237, 233, 226 | Subtle section dividers, disabled backgrounds |
| `--color-warm-gray-300` | `#C4BDB2` | 196, 189, 178 | Borders, placeholders, muted icons |
| `--color-warm-gray-500` | `#8A8278` | 138, 130, 120 | Secondary text, captions, metadata |
| `--color-warm-gray-700` | `#5C564E` | 92, 86, 78 | Body text on ivory backgrounds |
| `--color-warm-gray-900` | `#2A2724` | 42, 39, 36 | Headings on ivory, dark elevated surfaces |

### 2.2 Semantic Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--color-text-primary` | `#2A2724` on ivory · `#F7F4EE` on dark | Headings, primary body |
| `--color-text-secondary` | `#5C564E` on ivory · `#C4BDB2` on dark | Descriptions, supporting copy |
| `--color-text-muted` | `#8A8278` | Captions, timestamps, labels |
| `--color-text-accent` | `#C9A86A` | Prices, emphasis, links on dark |
| `--color-text-inverse` | `#F7F4EE` | Text on `--color-black` |
| `--color-border` | `#C4BDB2` at 40% opacity | Card borders, dividers |
| `--color-border-subtle` | `#EDE9E2` | Light section separators |
| `--color-border-accent` | `#C9A86A` at 60% opacity | Focused inputs, selected cards |
| `--color-surface-elevated` | `#FFFFFF` | Cards, modals, dropdowns on ivory pages |
| `--color-surface-dark` | `#1A1A1A` | Elevated panels on dark sections |
| `--color-overlay` | `#0B0B0B` at 60% | Hero overlays, modal backdrops |
| `--color-success` | `#4A7C59` | Form success, confirmation states |
| `--color-error` | `#9B4D4D` | Validation errors (muted, not alarming red) |
| `--color-warning` | `#A68B4B` | Caution states (gold-adjacent) |
| `--color-whatsapp` | `#25D366` | WhatsApp button only — isolated brand exception |

### 2.3 Section Themes

Pages alternate between light and dark sections for rhythm. Never place more than two consecutive sections of the same theme.

| Theme | Background | Text | Typical Sections |
|-------|------------|------|------------------|
| **Light** | `--color-ivory` | `--color-warm-gray-900` | Services, forms, about content |
| **Dark** | `--color-black` | `--color-ivory` | Hero, footer, testimonials, CTA bands |
| **Accent** | `--color-black` + gold details | Ivory + gold | Bridal highlight, premium packages |
| **Elevated** | `--color-white` | `--color-warm-gray-700` | Cards on ivory, booking steps |

### 2.4 Color Usage Rules

1. **Gold is precious** — reserve for CTAs, active nav, prices, bridal badges, and decorative rules. Never use gold for large background fills.
2. **Black is grounding** — hero, footer, and conversion bands anchor the experience.
3. **Ivory is the canvas** — default page background; warmer than pure white.
4. **Contrast minimum** — all text pairings must meet WCAG AA (4.5:1 body, 3:1 large text).
5. **No pure gradients** — if used at all, only subtle dark-to-transparent overlays on hero imagery.

### 2.5 CSS Custom Properties Block

```css
:root {
  /* Brand */
  --color-black: #0B0B0B;
  --color-ivory: #F7F4EE;
  --color-gold: #C9A86A;
  --color-champagne: #D4B483;
  --color-white: #FFFFFF;

  /* Warm Gray Scale */
  --color-warm-gray-100: #EDE9E2;
  --color-warm-gray-300: #C4BDB2;
  --color-warm-gray-500: #8A8278;
  --color-warm-gray-700: #5C564E;
  --color-warm-gray-900: #2A2724;

  /* Semantic */
  --color-text-primary: var(--color-warm-gray-900);
  --color-text-secondary: var(--color-warm-gray-700);
  --color-text-muted: var(--color-warm-gray-500);
  --color-text-accent: var(--color-gold);
  --color-text-inverse: var(--color-ivory);
  --color-border: rgba(196, 189, 178, 0.4);
  --color-border-subtle: var(--color-warm-gray-100);
  --color-surface-elevated: var(--color-white);
  --color-surface-dark: #1A1A1A;
  --color-overlay: rgba(11, 11, 11, 0.6);
  --color-success: #4A7C59;
  --color-error: #9B4D4D;
}
```

---

## 3. Typography

### 3.1 Font Families

| Role | Family | Fallback Stack | Weight Range |
|------|--------|----------------|--------------|
| **Display / Headings** | Playfair Display | `Georgia, "Times New Roman", serif` | 400, 500, 600 |
| **Body / UI** | Inter | `system-ui, -apple-system, sans-serif` | 400, 500, 600 |

**Alternates (acceptable substitutes):**
- Headings: Cormorant Garamond
- Body: Manrope, Poppins

**Loading strategy:** `font-display: swap` on all web fonts. Subset to Latin + common punctuation. Preload Playfair Display 500 and Inter 400.

### 3.2 Type Scale

Base size: **16px** (1rem). Scale ratio: **1.25** (major third) with manual adjustments at display sizes.

| Token | Size | Line Height | Letter Spacing | Font | Usage |
|-------|------|-------------|----------------|------|-------|
| `--text-display-xl` | 72px / 4.5rem | 1.05 | -0.02em | Playfair Display 500 | Hero headline (desktop) |
| `--text-display-lg` | 56px / 3.5rem | 1.08 | -0.02em | Playfair Display 500 | Page heroes (desktop) |
| `--text-display-md` | 40px / 2.5rem | 1.12 | -0.01em | Playfair Display 500 | Section headlines |
| `--text-display-sm` | 32px / 2rem | 1.15 | -0.01em | Playfair Display 500 | Sub-hero, bridal packages |
| `--text-heading-lg` | 28px / 1.75rem | 1.2 | 0 | Playfair Display 500 | H2 |
| `--text-heading-md` | 24px / 1.5rem | 1.25 | 0 | Playfair Display 500 | H3 |
| `--text-heading-sm` | 20px / 1.25rem | 1.3 | 0 | Playfair Display 500 | H4, card titles |
| `--text-body-lg` | 18px / 1.125rem | 1.6 | 0 | Inter 400 | Lead paragraphs, intros |
| `--text-body-md` | 16px / 1rem | 1.65 | 0 | Inter 400 | Default body |
| `--text-body-sm` | 14px / 0.875rem | 1.55 | 0.01em | Inter 400 | Captions, metadata |
| `--text-label` | 12px / 0.75rem | 1.4 | 0.08em | Inter 600 | Labels, overlines, badges |
| `--text-button` | 14px / 0.875rem | 1 | 0.06em | Inter 600 | Button text (uppercase) |
| `--text-button-lg` | 15px / 0.9375rem | 1 | 0.06em | Inter 600 | Primary hero CTAs |

### 3.3 Mobile Type Adjustments

| Desktop Token | Mobile Size |
|---------------|-------------|
| `--text-display-xl` | 40px / 2.5rem |
| `--text-display-lg` | 36px / 2.25rem |
| `--text-display-md` | 32px / 2rem |
| `--text-display-sm` | 28px / 1.75rem |
| `--text-heading-lg` | 24px / 1.5rem |

### 3.4 Typography Rules

| Rule | Detail |
|------|--------|
| Headlines | Playfair Display, sentence case (not ALL CAPS) |
| Overlines | Inter 600, uppercase, `--text-label`, gold or muted color |
| Body max-width | 65ch for readability |
| Paragraph spacing | `margin-bottom: 1.25em` |
| Links in body | Underline on hover only; gold on dark backgrounds |
| Prices | Inter 600, `--color-gold`, prefixed with "from" in muted weight |
| Quotes / testimonials | Playfair Display italic 400 for quote text |

### 3.5 Example Pairings

```
[OVERLINE — 12px Inter 600 uppercase, gold]
Bridal Studio

[HEADLINE — 40px Playfair Display 500, ivory]
Where Beauty Meets Luxury

[BODY — 16px Inter 400, warm gray 700, max 65ch]
Experience refined grooming and transformative beauty services
in an atmosphere of calm sophistication.
```

---

## 4. Spacing

### 4.1 Base Unit

**8px grid.** All spacing values are multiples of 8. Half-steps (4px) allowed for fine icon alignment and border-adjacent padding only.

### 4.2 Spacing Scale

| Token | Value | Common Usage |
|-------|-------|--------------|
| `--space-1` | 4px | Icon-to-label gap, tight inline spacing |
| `--space-2` | 8px | Compact padding, badge padding |
| `--space-3` | 12px | Input internal padding (vertical) |
| `--space-4` | 16px | Card padding (mobile), stack gaps |
| `--space-5` | 20px | — |
| `--space-6` | 24px | Component internal padding, grid gaps |
| `--space-8` | 32px | Card padding (desktop), section sub-gaps |
| `--space-10` | 40px | Between content blocks within a section |
| `--space-12` | 48px | Small section padding (mobile) |
| `--space-16` | 64px | Section padding (mobile vertical) |
| `--space-20` | 80px | Section padding (desktop vertical) |
| `--space-24` | 96px | Large section padding (desktop) |
| `--space-32` | 128px | Hero vertical padding (desktop) |

### 4.3 Layout Spacing

| Context | Mobile | Desktop |
|---------|--------|---------|
| Page horizontal padding | 20px (`--space-5`) | 48px (`--space-12`) |
| Max content width | 100% | 1200px |
| Max text width | 100% | 720px |
| Section vertical padding | 64px (`--space-16`) | 96–128px (`--space-24` / `--space-32`) |
| Grid column gap | 16px (`--space-4`) | 24–32px (`--space-6` / `--space-8`) |
| Stack gap (related items) | 16px | 24px |
| Stack gap (sections within page) | 40px | 64px |

### 4.4 Component Spacing

| Component | Padding | Gap |
|-----------|---------|-----|
| Button (default) | 12px 28px | — |
| Button (large) | 16px 36px | — |
| Input field | 14px 16px | — |
| Service card | 24px (mobile) · 32px (desktop) | — |
| Testimonial card | 32px | 16px internal |
| Nav item horizontal | — | 32px between items |
| Form field stack | — | 20px between fields |
| Footer column gap | — | 48px |

---

## 5. Shadows

Shadows are soft and warm-toned — never harsh or blue-tinted. Use sparingly to suggest elevation without breaking the flat luxury aesthetic.

### 5.1 Shadow Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-none` | `none` | Flat elements, dark sections |
| `--shadow-xs` | `0 1px 2px rgba(42, 39, 36, 0.04)` | Subtle input resting state |
| `--shadow-sm` | `0 2px 8px rgba(42, 39, 36, 0.06)` | Cards on ivory, service cards |
| `--shadow-md` | `0 4px 16px rgba(42, 39, 36, 0.08)` | Elevated cards, dropdowns |
| `--shadow-lg` | `0 8px 32px rgba(42, 39, 36, 0.10)` | Modals, mobile drawer |
| `--shadow-xl` | `0 16px 48px rgba(42, 39, 36, 0.12)` | Image lightbox, booking summary |
| `--shadow-gold` | `0 4px 24px rgba(201, 168, 106, 0.20)` | Primary CTA hover only |
| `--shadow-inner` | `inset 0 1px 2px rgba(42, 39, 36, 0.06)` | Pressed input, inset panels |

### 5.2 Shadow Rules

1. **Dark sections** — no shadows on elements; use borders (`1px solid rgba(255,255,255,0.08)`) for separation.
2. **Cards on ivory** — `--shadow-sm` at rest, `--shadow-md` on hover.
3. **CTAs** — no shadow at rest; `--shadow-gold` on hover for primary buttons only.
4. **Sticky header** — `--shadow-sm` when scrolled, none at top of page.
5. **Never stack** more than one shadow level on a single element.

---

## 6. Border Radius

Corners are gently rounded — refined, not playful. Consistent radii reinforce material quality.

### 6.1 Radius Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-none` | 0 | Hero full-bleed images, dividers |
| `--radius-sm` | 4px | Badges, tags, small chips |
| `--radius-md` | 8px | Buttons, inputs, nav dropdown items |
| `--radius-lg` | 12px | Cards, service cards, form containers |
| `--radius-xl` | 16px | Testimonial cards, booking summary panel |
| `--radius-2xl` | 24px | Modal containers, bridal package cards |
| `--radius-full` | 9999px | Avatars, pill badges, WhatsApp button |

### 6.2 Radius Pairings

| Component | Radius |
|-----------|--------|
| Primary button | `--radius-md` (8px) |
| Secondary / ghost button | `--radius-md` (8px) |
| Text input | `--radius-md` (8px) |
| Service card | `--radius-lg` (12px) |
| Gallery image | `--radius-lg` (12px) |
| Testimonial card | `--radius-xl` (16px) |
| Bridal package card | `--radius-2xl` (24px) |
| Avatar (review) | `--radius-full` |
| Mobile sticky bar | `--radius-none` (edge-to-edge) |
| Floating WhatsApp | `--radius-full` |

---

## 7. Components

### 7.1 Buttons

#### Primary (Gold)

Primary conversion action — Book Appointment, Submit, Request Consultation.

| State | Background | Text | Border | Shadow |
|-------|------------|------|--------|--------|
| Default | `--color-gold` | `--color-black` | none | none |
| Hover | `--color-champagne` | `--color-black` | none | `--shadow-gold` |
| Active | `#B8974F` | `--color-black` | none | none |
| Disabled | `--color-warm-gray-300` | `--color-warm-gray-500` | none | none |
| Focus | — | — | 2px offset ring `--color-gold` | — |

- Typography: `--text-button`, uppercase, letter-spacing 0.06em
- Min height: 48px (touch target)
- Large variant: 56px height, `--text-button-lg`, used in hero and CTA bands

#### Secondary (Outline)

| State | Background | Text | Border |
|-------|------------|------|--------|
| Default | transparent | `--color-ivory` on dark · `--color-warm-gray-900` on light | 1px `--color-gold` |
| Hover | `rgba(201, 168, 106, 0.10)` | `--color-gold` | 1px `--color-champagne` |

Used for: Bridal Consultation, View Packages, Explore Services.

#### Ghost / Text

- No background, no border
- Text: `--color-gold` on dark · `--color-warm-gray-700` on light
- Underline appears on hover
- Used for: "Read more", "View all reviews", breadcrumb links

#### Icon Button

- 44×44px minimum
- Used in: mobile menu, gallery lightbox close, carousel arrows
- Subtle `--color-warm-gray-300` border on light; `rgba(255,255,255,0.15)` on dark

---

### 7.2 Navigation

#### Desktop Header

| Property | Value |
|----------|-------|
| Height | 80px |
| Background | transparent at top → `--color-black` at 95% opacity on scroll |
| Logo height | 36px |
| Nav links | Inter 500, 14px, `--color-ivory`, 0.04em letter-spacing |
| Active link | `--color-gold`, subtle 2px bottom border |
| Bridal Studio link | `--color-gold` with optional ★ badge |
| CTA | Primary button (compact), right-aligned |

#### Mobile Header

| Property | Value |
|----------|-------|
| Height | 64px |
| Background | `--color-black` |
| Drawer | Full-height, `--color-black` bg, slides from right |
| Drawer width | 85vw, max 360px |
| Drawer links | Playfair Display 24px, `--space-6` vertical gap |
| Bridal link | Gold text, positioned in top third |
| Drawer CTA | Primary button, sticky at drawer bottom |

#### Sticky Mobile Bar

| Property | Value |
|----------|-------|
| Position | Fixed bottom, full width |
| Height | 56px |
| Background | `--color-black` with top border `1px rgba(201,168,106,0.3)` |
| Contents | Book (gold fill) + WhatsApp (icon only, green) |
| Appears | After first scroll, all pages except booking flow |

---

### 7.3 Cards

#### Service Card

```
┌─────────────────────────────────┐
│  [Category overline — gold]     │
│  Service Name — Playfair 20px   │
│  Description — Inter 14px muted │
│                                 │
│  ○ 45 min    from ₹1,200       │
│                                 │
│  [Book →]                       │
└─────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| Background | `--color-white` on ivory pages · `--color-surface-dark` on dark |
| Border | 1px `--color-border` |
| Radius | `--radius-lg` |
| Shadow | `--shadow-sm`, `--shadow-md` on hover |
| Hover | Border → `--color-border-accent`, translateY(-2px) |
| Padding | 24px mobile · 32px desktop |

#### Bridal Package Card

| Property | Value |
|----------|-------|
| Background | `--color-surface-dark` |
| Border | 1px `--color-gold` at 30% opacity |
| Featured tier | Full `--color-gold` border, "Most Popular" badge |
| Radius | `--radius-2xl` |
| Price | Playfair Display 32px, gold |

#### Testimonial Card

| Property | Value |
|----------|-------|
| Background | `--color-surface-dark` |
| Quote | Playfair Display italic |
| Avatar | 48px, `--radius-full` |
| Stars | Gold, 14px |
| Radius | `--radius-xl` |

---

### 7.4 Form Elements

#### Text Input

| Property | Value |
|----------|-------|
| Height | 52px |
| Background | `--color-white` |
| Border | 1px `--color-border` |
| Radius | `--radius-md` |
| Font | Inter 16px (prevents iOS zoom) |
| Placeholder | `--color-warm-gray-500` |
| Focus | Border `--color-gold`, ring 2px `rgba(201,168,106,0.25)` |
| Error | Border `--color-error`, message below in 14px |

#### Select / Dropdown

- Same dimensions as text input
- Custom chevron icon (stroke, not filled)
- Dropdown panel: `--shadow-md`, `--radius-lg`, max-height 240px

#### Textarea

- Min height: 120px
- Same border/focus treatment as input

#### Checkbox / Radio

- 20×20px, `--radius-sm` (checkbox) · `--radius-full` (radio)
- Checked: `--color-gold` fill, dark checkmark
- Label: Inter 14px, 8px gap from control

#### Form Label

- Inter 600, `--text-label`, uppercase, `--color-warm-gray-500`
- 8px margin below label, 20px margin below field group

#### Booking Step Indicator

```
  ●────────○────────○
  Service   Date     Details
```

- Active step: gold filled circle (10px)
- Completed: gold circle with check
- Upcoming: `--color-warm-gray-300` outline
- Connector line: 1px `--color-warm-gray-300`, gold when step completed

---

### 7.5 Hero

#### Full-Screen Hero (Home, Bridal)

| Property | Value |
|----------|-------|
| Height | 100vh (min 600px, max 900px) |
| Image | Full-bleed, object-fit cover |
| Overlay | `--color-overlay` gradient bottom-heavy |
| Content position | Bottom-left third (desktop), centered (mobile) |
| Headline | `--text-display-xl` (responsive) |
| CTAs | Primary + Secondary, horizontal (desktop), stacked (mobile) |
| Scroll indicator | Thin gold line, subtle bounce (see Motion) |

---

### 7.6 Gallery

#### Image Grid

| Property | Value |
|----------|-------|
| Columns | 2 (mobile) · 3 (tablet) · 4 (desktop) |
| Gap | 8px (mobile) · 16px (desktop) |
| Image radius | `--radius-lg` |
| Hover | Subtle scale 1.03, overlay with category label |
| Lightbox | `--shadow-xl`, dark backdrop, swipe on mobile |

#### Before / After Slider

- Vertical gold divider handle, 2px line
- Drag or tap to reveal
- Labels: "Before" / "After" in `--text-label`

---

### 7.7 Badges & Tags

| Variant | Background | Text | Usage |
|---------|------------|------|-------|
| Gold | `rgba(201,168,106,0.15)` | `--color-gold` | Bridal ★, Featured, Most Popular |
| Muted | `--color-warm-gray-100` | `--color-warm-gray-700` | Duration, category |
| Dark | `rgba(255,255,255,0.10)` | `--color-ivory` | Tags on dark cards |

- Typography: `--text-label`
- Padding: 4px 10px
- Radius: `--radius-sm`

---

### 7.8 Footer

| Property | Value |
|----------|-------|
| Background | `--color-black` |
| Text | `--color-warm-gray-500` |
| Headings | Inter 600, `--text-label`, uppercase, `--color-ivory` |
| Links | `--color-warm-gray-300`, hover → `--color-gold` |
| Social icons | 20px, stroke style, hover → gold |
| CTA band (above) | Full-width, `--color-surface-dark` bg, gold CTA |
| Padding | 64px top · 32px bottom |
| Divider | 1px `rgba(255,255,255,0.08)` above copyright |

---

### 7.9 WhatsApp Floating Button

| Property | Value |
|----------|-------|
| Size | 56px diameter |
| Position | Bottom-right (desktop), bottom-left (mobile) |
| Background | `--color-whatsapp` |
| Icon | White, 28px |
| Shadow | `--shadow-md` |
| Quick actions menu | Opens above button, dark panel, 3 action items |
| Z-index | Above sticky bar |

---

### 7.10 Breadcrumbs

- Inter 14px, `--color-warm-gray-500`
- Separator: `/` or `›` in muted
- Current page: `--color-warm-gray-900`, not linked
- Mobile: show parent only (`‹ Hair`)

---

### 7.11 CTA Bands

Reusable full-width conversion section appearing before footer.

| Property | Value |
|----------|-------|
| Background | `--color-black` |
| Headline | Playfair Display, `--text-display-sm`, ivory |
| Subtext | Inter 18px, `--color-warm-gray-500` |
| Buttons | Primary (Book) + Secondary (Bridal) |
| Padding | 80px vertical |

---

### 7.12 Accordion (FAQs)

| Property | Value |
|----------|-------|
| Item border | 1px `--color-border` bottom |
| Question | Playfair Display 18px, padding 20px 0 |
| Answer | Inter 16px, `--color-text-secondary`, padding 0 0 20px |
| Icon | Gold `+` / `−`, 16px |
| Animation | Height expand, 250ms ease (see Motion) |

---

## 8. Motion Guidelines

### 8.1 Philosophy

Motion should feel **calm and intentional** — like a door closing softly, not a slot machine. The requirements explicitly prohibit excessive animation. When in doubt, leave it static.

### 8.2 Duration Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--duration-instant` | 100ms | Button active state, checkbox toggle |
| `--duration-fast` | 200ms | Hover color changes, icon shifts |
| `--duration-normal` | 300ms | Card hover, dropdown open, accordion |
| `--duration-slow` | 500ms | Page section fade-in, hero text reveal |
| `--duration-slower` | 800ms | Hero image Ken Burns (subtle), scroll indicator |

### 8.3 Easing

| Token | Value | Usage |
|-------|-------|-------|
| `--ease-default` | `cubic-bezier(0.4, 0, 0.2, 1)` | General transitions |
| `--ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | Elements exiting |
| `--ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | Elements entering |
| `--ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | Hover states, accordion |

No bounce, elastic, or spring easing.

### 8.4 Allowed Animations

| Animation | Element | Spec |
|-----------|---------|------|
| **Fade in up** | Section content on scroll | Opacity 0→1, translateY 16px→0, `--duration-slow`, `--ease-out`. Fire once. |
| **Hero text reveal** | Hero headline + subtext | Staggered 100ms delay between lines, fade in up |
| **Card hover lift** | Service cards, gallery items | translateY(−2px), shadow increase, `--duration-normal` |
| **Image hover scale** | Gallery grid | scale(1.03), `--duration-normal` |
| **Button hover** | Primary CTA | Background color shift + `--shadow-gold`, `--duration-fast` |
| **Header scroll** | Sticky nav | Background opacity 0→0.95, `--duration-normal` |
| **Drawer slide** | Mobile nav | translateX(100%→0), `--duration-normal`, `--ease-out` |
| **Accordion expand** | FAQ items | Height auto, `--duration-normal` |
| **Step transition** | Booking flow | Crossfade between steps, `--duration-normal` |
| **Scroll indicator** | Hero bottom | Subtle translateY oscillation 6px, `--duration-slower`, infinite |
| **Skeleton shimmer** | Image loading | Opacity pulse on `--color-warm-gray-100`, `--duration-slower` |
| **Toast / success** | Form submission | Fade in + slide up 8px, `--duration-normal` |

### 8.5 Prohibited Animations

- Parallax scrolling
- Scroll-jacking or snap-scroll sections
- Auto-playing carousels (user-initiated only)
- Confetti, particles, or decorative motion
- 3D transforms or flip animations
- Loading spinners longer than 1s without skeleton fallback
- Text typing effects
- Cursor followers or custom cursors
- Page transition wipes or slides between routes

### 8.6 Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

All scroll-triggered animations must be skipped. Content appears immediately.

### 8.7 Performance Rules

1. Animate only `transform` and `opacity` — never `width`, `height`, or `top/left`.
2. Use `will-change: transform` sparingly and only during active animation.
3. Hero video (if used): autoplay muted, loop, poster fallback, < 5MB.
4. Intersection Observer for scroll animations — threshold 0.15, fire once.
5. No animation on initial page load that delays Largest Contentful Paint.

---

## 9. Iconography

| Property | Value |
|----------|-------|
| Style | Outlined stroke, 1.5px weight |
| Size | 20px (inline) · 24px (standalone) · 28px (FAB) |
| Color | Inherits text color; gold for emphasis |
| Source | Lucide Icons or Phosphor (light weight) |
| Avoid | Filled/solid icons, emoji, salon clipart |

**Common icons:** calendar, clock, phone, mail, map-pin, star, chevron-down, arrow-right, menu, x, instagram, check, whatsapp.

---

## 10. Imagery

| Type | Treatment |
|------|-----------|
| Hero | Full-bleed, warm color grade, high contrast, shallow depth of field |
| Services | Clean editorial photography, neutral backgrounds |
| Bridal | Warm golden tones, emotional, before/after pairs |
| Gallery | Consistent aspect ratio per row (3:4 portrait preferred) |
| Team | Professional headshots, soft lighting, ivory or dark bg |
| Interior | Wide shots showcasing space, ambiance, cleanliness |

**Technical:** WebP format, responsive `srcset`, lazy load below fold, blur-up placeholder (`--color-warm-gray-100`).

---

## 11. Z-Index Scale

| Token | Value | Element |
|-------|-------|---------|
| `--z-base` | 0 | Default content |
| `--z-elevated` | 10 | Cards on hover, sticky service bar |
| `--z-header` | 100 | Navigation header |
| `--z-sticky` | 200 | Mobile sticky bar |
| `--z-drawer` | 300 | Mobile nav drawer |
| `--z-overlay` | 400 | Modal backdrop |
| `--z-modal` | 500 | Modals, lightbox |
| `--z-whatsapp` | 600 | WhatsApp FAB |
| `--z-toast` | 700 | Success/error toasts |

---

## 12. Breakpoints

| Token | Value | Target |
|-------|-------|--------|
| `--bp-sm` | 640px | Large phones |
| `--bp-md` | 768px | Tablets |
| `--bp-lg` | 1024px | Small desktops |
| `--bp-xl` | 1280px | Desktops |
| `--bp-2xl` | 1536px | Wide screens |

**Design approach:** Mobile-first. Primary breakpoint for layout shifts: 768px and 1024px.

---

## 13. Implementation Notes

### 13.1 CSS Architecture

- Use CSS custom properties for all tokens defined in this document
- Tailwind CSS recommended with extended theme mapping to these tokens
- Dark/light section theming via `data-theme="dark"` or `.section-dark` class on section wrappers

### 13.2 Tailwind Theme Extension (Reference)

```js
// tailwind.config — excerpt
theme: {
  extend: {
    colors: {
      black: '#0B0B0B',
      ivory: '#F7F4EE',
      gold: { DEFAULT: '#C9A86A', champagne: '#D4B483' },
      warm: {
        100: '#EDE9E2', 300: '#C4BDB2', 500: '#8A8278',
        700: '#5C564E', 900: '#2A2724',
      },
    },
    fontFamily: {
      display: ['Playfair Display', 'Georgia', 'serif'],
      body: ['Inter', 'system-ui', 'sans-serif'],
    },
    borderRadius: {
      sm: '4px', md: '8px', lg: '12px', xl: '16px', '2xl': '24px',
    },
  },
}
```

### 13.3 Component Library

Build components in this order (aligned with conversion priority):

1. Button (primary, secondary, ghost)
2. Typography styles
3. Header + mobile drawer + sticky bar
4. Service card
5. Form inputs + booking step indicator
6. Hero section
7. Testimonial card
8. Bridal package card
9. CTA band
10. Footer
11. Gallery grid + lightbox
12. Accordion (FAQ)
13. WhatsApp FAB
14. Breadcrumbs

---

## 14. Design QA Checklist

- [ ] All colors from defined tokens — no one-off hex values
- [ ] Playfair Display for headings, Inter for body — no font mixing within roles
- [ ] 8px spacing grid adhered to across all components
- [ ] Touch targets ≥ 44×44px on mobile
- [ ] WCAG AA contrast on all text/background pairings
- [ ] Gold used only for accents and CTAs — not large fills
- [ ] Animations respect `prefers-reduced-motion`
- [ ] No prohibited animations (parallax, auto-carousel, bounce easing)
- [ ] Shadows warm-toned, not blue-tinted
- [ ] Mobile sticky bar does not overlap WhatsApp FAB
- [ ] Forms use 16px input font size (no iOS zoom)
- [ ] Images use WebP with lazy loading below fold

---

*This design system aligns with [ClientRequirements.md](./ClientRequirements.md) and supports all pages defined in [Sitemap.md](./Sitemap.md). It is the single source of truth for visual design during UI design and frontend development.*

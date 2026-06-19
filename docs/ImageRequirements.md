# Luxe Studio — Image Requirements

Professional photography brief for replacing all placeholder (Unsplash) assets across the website.

**Brand:** Luxe Studio Salon & Spa · Jubilee Hills, Hyderabad  
**Visual direction:** Luxury hotel / premium spa / high-end editorial — never stock-photo generic  
**Palette context:** Deep black, ivory, gold accents — images should complement, not clash

---

## Global Standards

### Delivery format

| Use case | Format | Colour | Min resolution | Compression |
|----------|--------|--------|----------------|-------------|
| Full-bleed heroes | JPEG or WebP | sRGB | See per-section | 80–85% quality |
| Editorial / cards | JPEG or WebP | sRGB | 2× display size | 80–85% quality |
| Portraits (team, founder) | JPEG | sRGB | 1600 px long edge | 85% quality |
| Avatars (reviews) | JPEG or WebP | sRGB | 400 × 400 px | 85% quality |
| Gallery / portfolio | JPEG | sRGB | 2400 px long edge | 80–85% quality |

### Photography principles

- **Natural light preferred** for interiors; soft diffused window light or warm salon lighting (2700–3200 K).
- **No harsh on-camera flash** on faces — bridal and makeup must read as skin-flattering and editorial.
- **Shallow depth of field** acceptable for detail shots; interiors should remain sharp front-to-back.
- **Consistent colour grade** across the full shoot — warm neutrals, true skin tones, no oversaturated gold filters.
- **No visible competitor branding**, watermarks, or unrelated logos.
- **Model releases** required for all identifiable clients, staff, and bridal subjects.
- **Hyderabad context** where relevant — South Indian bridal aesthetics, local skin tones, climate-appropriate hair textures.

### File naming convention

```
luxe-{category}-{descriptor}-{orientation}.{ext}

Examples:
luxe-hero-home-landscape.jpg
luxe-bridal-morning-portrait-portrait.jpg
luxe-team-aditi-rao-portrait.jpg
luxe-gallery-hair-balayage-portrait.jpg
```

### Aspect ratios used on site

| Ratio | Typical use |
|-------|---------------|
| 16∶9 landscape | Homepage hero, bridal hero, page hero backgrounds |
| 3∶4 portrait | Service category cards, team portraits |
| 4∶5 portrait | Editorial sections, service detail hero, social strip |
| 1∶1 square | Gallery grid cells, before/after slider |
| 16∶9 wide | Environment secondary shots |

---

## Site-Wide Shared Assets

### Brand mark (generated — not a photo shoot)

| Asset | Purpose | Dimensions | Notes |
|-------|---------|------------|-------|
| Favicon / app icon | Browser tab, bookmarks | 32 × 32 px (PNG) | Gold “L” on black — supplied as vector/SVG for design team |
| Open Graph images | Social sharing previews | 1200 × 630 px | Dynamically generated; optional hero still may be used as background in future |

---

# Page-by-Page Requirements

---

## 1. Homepage (`/`)

### 1.1 Hero — Full-bleed background

| Field | Specification |
|-------|---------------|
| **Image key** | `images.hero` |
| **Purpose** | First impression; establish premium salon atmosphere; support headline overlay |
| **Composition** | Wide establishing shot of the salon interior — reception or main styling floor. Subject off-centre (rule of thirds) leaving negative space lower-left for headline text. No faces required; focus on space, light, and material quality. |
| **Orientation** | Landscape |
| **Subject** | Luxe Studio interior — styling stations, mirrors, warm lighting, clean lines. Optional: stylist working in soft background blur. |
| **Mood** | Calm, aspirational, intimate luxury — “quiet counterpoint to the city” |
| **Dimensions** | **3840 × 2160 px** (16∶9) — cropped to `object-[center_30%]` on site; keep key detail in upper two-thirds |
| **Notes** | Dark vignette applied in CSS; image should not be too bright in lower third. Ken Burns zoom animation — shoot slightly wider than final frame. |

### 1.2 Services overview — Category cards (×4)

Displayed as full-bleed portrait cards with text overlay.

| Image key | Category | Purpose | Composition | Orientation | Subject | Mood | Dimensions |
|-----------|----------|---------|-------------|-------------|---------|------|------------|
| `categories.hair` | Hair | Drive clicks to `/services/hair` | Close or mid shot of hair as hero — colour, cut line, or styling detail. Face optional (profile or back of head). | Portrait 3∶4 | Precision cut, balayage, or finished blow-dry | Craftsmanship, polished | **1200 × 1600 px** |
| `categories.skin` | Skin | Drive clicks to `/services/skin` | Facial treatment moment — mask application, serum, or post-facial glow. Client relaxed, eyes closed. | Portrait 3∶4 | Facial treatment in progress or glowing result | Restorative, clinical-calm | **1200 × 1600 px** |
| `categories.makeup` | Makeup | Drive clicks to `/services/makeup` | Makeup application detail — brush on lid, lip, or finished evening look. | Portrait 3∶4 | Artist hands + client face (partial or full) | Editorial glamour | **1200 × 1600 px** |
| `categories.spa` | Spa | Drive clicks to `/services/spa` | Head spa or body ritual — oil, massage hands, steam. No cluttered background. | Portrait 3∶4 | Scalp massage or shoulder treatment | Deep relaxation | **1200 × 1600 px** |

### 1.3 About salon — Editorial portrait

| Field | Specification |
|-------|---------------|
| **Image key** | `images.salonDetail` |
| **Purpose** | Humanise the brand; show craft and environment on homepage |
| **Composition** | Vertical editorial frame with gold-offset border (CSS). Stylist at work or intimate salon detail — product shelf, mirror reflection, or hands styling hair. |
| **Orientation** | Portrait 4∶5 |
| **Subject** | Salon craft moment — not a wide empty room |
| **Mood** | Unhurried, artisanal |
| **Dimensions** | **1600 × 2000 px** |

### 1.4 Bridal highlight

| Field | Specification |
|-------|---------------|
| **Image key** | `images.heroBridal` (shared with bridal page hero) |
| **Purpose** | Convert homepage visitors to bridal consultations |
| **Composition** | Bride in full bridal look — three-quarter or profile. Jewellery and hair visible. Soft background (studio or getting-ready room). Space on left for text on desktop. |
| **Orientation** | Portrait 4∶5 |
| **Subject** | South Indian or contemporary bridal client in HD makeup + ceremonial hair |
| **Mood** | Confident, luminous, once-in-a-lifetime |
| **Dimensions** | **1600 × 2000 px** |

### 1.5 Gallery preview — Portfolio strip (×6)

Mixed categories; displayed in horizontal strip / grid.

| Slot | Category | Purpose | Composition | Orientation | Subject | Mood | Dimensions |
|------|----------|---------|-------------|-------------|---------|------|------------|
| 1 | Hair | Showcase colour work | Finished hair, movement, natural light | Square or 4∶5 | Balayage or keratin result | Fresh, vibrant | **1200 × 1200 px** |
| 2 | Hair | Showcase styling | Updo or blow-dry | Square | Event-ready hair | Elegant | **1200 × 1200 px** |
| 3 | Makeup | Showcase artistry | Evening or soft glam finished look | Square | Full face, camera-aware | Polished | **1200 × 1200 px** |
| 4 | Makeup | Engagement context | Traditional or fusion attire complement | Square | Pre-wedding makeup | Romantic | **1200 × 1200 px** |
| 5 | Bridal | Showcase bridal studio | Full bridal ensemble | Square or 4∶5 | Bride ready for ceremony | Celebratory | **1200 × 1200 px** |
| 6 | Bridal | Transformation proof | Post-makeup bridal glow | Square | Close portrait | Radiant | **1200 × 1200 px** |

*Maps to `galleryImages` IDs 1–6 on homepage preview.*

### 1.6 Testimonials — Client avatars (×3 on homepage)

| Field | Specification |
|-------|---------------|
| **Image keys** | `testimonials[0–2]` |
| **Purpose** | Trust signal; humanise quoted reviews |
| **Composition** | Tight headshot, centred face, neutral or soft smile |
| **Orientation** | Square (displayed as circle) |
| **Subject** | Real clients (with signed release) or staff-approved models representing target demographic (22–45, Hyderabad professional) |
| **Mood** | Warm, approachable, credible — not overly retouched |
| **Dimensions** | **400 × 400 px** minimum (displayed at 52 px; supply 2×) |

### 1.7 Social strip — Instagram editorial

| Field | Specification |
|-------|---------------|
| **Image key** | `gallery.makeup1` (dedicated social asset recommended) |
| **Purpose** | Encourage Instagram follow; “behind the chair” narrative |
| **Composition** | Candid artist-at-work or product flat-lay with hands. Slightly editorial, not stiff posing. |
| **Orientation** | Portrait 4∶5 |
| **Subject** | Makeup application, brush kit, or stylist adjusting hair |
| **Mood** | Authentic studio life, aspirational but real |
| **Dimensions** | **1600 × 2000 px** |

### 1.8 Trust strip / Footer CTA

No photography required — typography and UI only.

---

## 2. About (`/about`)

### 2.1 Page hero — Background texture

| Field | Specification |
|-------|---------------|
| **Image key** | `images.salonInterior` |
| **Purpose** | Atmospheric depth behind page title (25% opacity + vignette) |
| **Composition** | Wide interior — reception, seating, or corridor. Low detail contrast; reads as texture not focal point. |
| **Orientation** | Landscape |
| **Subject** | Full salon ambiance |
| **Mood** | Serene, spacious |
| **Dimensions** | **2400 × 1350 px** (16∶9) |

### 2.2 About story — Full editorial

| Field | Specification |
|-------|---------------|
| **Image key** | `images.salonInterior` (homepage/about full variant) |
| **Purpose** | Anchor the “sanctuary on Road No. 36” narrative |
| **Composition** | Inviting wide or mid shot of the main salon floor — show scale and finish quality. |
| **Orientation** | Portrait 4∶5 (cropped from landscape or shot vertically) |
| **Subject** | Salon interior at its best — morning light, stations prepared |
| **Mood** | Sanctuary, refined |
| **Dimensions** | **1600 × 2000 px** |

### 2.3 Founder portrait

| Field | Specification |
|-------|---------------|
| **Image key** | `images.founder` |
| **Purpose** | Build founder trust; accompany quote from Aditi Rao |
| **Composition** | Classic editorial portrait — shoulders up or three-quarter. Neutral studio background (ivory, warm grey, or soft salon bokeh). Direct or slight off-camera gaze. |
| **Orientation** | Portrait 3∶4 |
| **Subject** | Aditi Rao, Founder & Creative Director |
| **Mood** | Confident, warm, authoritative — not corporate stiff |
| **Dimensions** | **1200 × 1600 px** |

### 2.4 Team portraits (×4)

| Member | Image key | Purpose | Composition | Orientation | Subject | Mood | Dimensions |
|--------|-----------|---------|-------------|-------------|---------|------|------------|
| Lead (featured) | `founder` or dedicated | Hero team placement | Full-length or ¾ in salon environment | Portrait 3∶4 | Aditi Rao at studio | Leadership | **1600 × 2133 px** |
| Senior stylist | `team[0]` | Staff credibility | In salon, arms relaxed, professional attire | Portrait 4∶5 | Vikram Singh at station | Expert, approachable | **1200 × 1500 px** |
| Skin therapist | `team[1]` | Staff credibility | Treatment room or clean background | Portrait 4∶5 | Sneha Iyer | Clinical-calm | **1200 × 1500 px** |
| Bridal artist | `team[2]` | Bridal trust | With brush or bridal setup visible | Portrait 4∶5 | Riya Kapoor | Artistic | **1200 × 1500 px** |

*Consistent lighting and background treatment across all four portraits.*

### 2.5 Certifications & Awards sections

No images — typographic brand list only.

### 2.6 Salon environment — Interior grid (×4)

| Slot | Image key | Purpose | Composition | Orientation | Subject | Mood | Dimensions |
|------|-----------|---------|-------------|-------------|---------|------|------------|
| Hero | `salonInterior` | Lead the space section | Wide reception or main floor | Portrait 4∶5 (tall) | Entrance to salon experience | Grand yet intimate | **2000 × 2500 px** |
| Secondary 1 | `gallery.interior1` | Show styling stations | Row of mirrors and chairs | Landscape 16∶9 | Styling stations | Clean, ready | **1920 × 1080 px** |
| Secondary 2 | `gallery.interior2` | Show product/retail detail | Kerastase/L'Oréal display or product shelf | Landscape 16∶9 | Premium product display | Curated | **1920 × 1080 px** |
| Secondary 3 | `salonDetail` | Texture/detail shot | Material close-up — chair leather, gold fixture, fresh towels | Landscape 16∶9 | Salon detail | Tactile luxury | **1920 × 1080 px** |

---

## 3. Services (`/services`)

### 3.1 Page hero

Text-only hero (no background image). No photography required.

### 3.2 Services overview — Category cards

Same four images as **§1.2**.

### 3.3 Why Choose Us / Bridal spotlight / Footer CTA

No photography required.

---

## 4. Service category pages (`/services/hair`, `/skin`, `/makeup`, `/spa`)

### 4.1 Page hero

Text-only. No photography required.

### 4.2 Service cards

Each service uses a dedicated image in the card grid. Supply **one strong image per service** (13 total).

| Service | Image key | Purpose | Composition | Orientation | Subject | Mood | Dimensions |
|---------|-----------|---------|-------------|-------------|---------|------|------------|
| Haircut | `categories.hair` | Represent precision cut service | Finished cut + blow-dry, clean lines visible | Landscape or 4∶5 | Client profile showing cut shape | Sharp, everyday luxury | **1600 × 2000 px** |
| Styling | `gallery.hair2` | Event styling | Updo or waves, evening-ready | 4∶5 | Styled hair, optional earring/jewellery | Occasion glamour | **1600 × 2000 px** |
| Coloring | `gallery.hair1` | Colour transformation | Balayage or highlights, dimension visible | 4∶5 | Hair colour in natural light | Vibrant, healthy | **1600 × 2000 px** |
| Hair Spa | `categories.hair` | Restorative treatment | Steam, mask, or scalp massage | 4∶5 | Treatment in progress | Nourishing | **1600 × 2000 px** |
| Keratin Treatment | `gallery.hair1` | Smoothing result | Sleek, frizz-free hair movement | 4∶5 | Long hair showing shine | Transformative | **1600 × 2000 px** |
| Facial | `categories.skin` | Custom facial | Mask, serum, or post-facial glow | 4∶5 | Relaxed client | Radiant | **1600 × 2000 px** |
| Cleanup | `categories.skin` | Express skin refresh | Cleansing step or fresh face | 4∶5 | Clean, glowing skin | Fresh | **1600 × 2000 px** |
| Detan | `categories.skin` | Even tone result | Before/after optional; even skin tone | 4∶5 | Shoulders/up face, natural | Restored | **1600 × 2000 px** |
| Party Makeup | `gallery.makeup1` | Evening glamour | Full glam or soft party look | 4∶5 | Finished makeup | Confident | **1600 × 2000 px** |
| Engagement Makeup | `gallery.makeup2` | Pre-wedding elegance | Traditional or fusion engagement look | 4∶5 | Full face + attire hint | Romantic | **1600 × 2000 px** |
| Bridal Makeup | `heroBridal` | Standalone bridal service | Full bridal portrait | 4∶5 | Wedding-ready bride | Timeless | **1600 × 2000 px** |
| Head Spa | `categories.spa` | Scalp ritual | Oil application, massage hands | 4∶5 | Top-down or side scalp shot | Indulgent | **1600 × 2000 px** |
| Body Spa | `categories.spa` | Full-body relaxation | Massage, wrap, or spa room | 4∶5 | Shoulder/back treatment (modest drape) | Serene | **1600 × 2000 px** |

### 4.3 Gallery preview (per category)

Pulls from gallery pool — see **§7 Gallery** for category-specific shot lists. Displayed 4–6 images per category page.

---

## 5. Service detail pages (`/services/[category]/[slug]`)

### 5.1 Page hero

Text-only (light theme). No photography required.

### 5.2 Service hero image

| Field | Specification |
|-------|---------------|
| **Source** | Same image as service card (table §4.2) |
| **Purpose** | Primary visual for the treatment; supports booking decision |
| **Composition** | Strong single subject; minimal distraction; works at large size |
| **Orientation** | Portrait 4∶5 |
| **Dimensions** | **2000 × 2500 px** (displayed large on desktop) |
| **Mood** | Match service — restorative for spa, bold for colour, luminous for bridal |

### 5.3 Related gallery preview

Category-matched gallery images — see **§7**.

---

## 6. Bridal Studio (`/bridal`)

### 6.1 Hero — Full-bleed background

| Field | Specification |
|-------|---------------|
| **Image key** | `images.heroBridal` |
| **Purpose** | Emotional entry point for wedding enquiries |
| **Composition** | Bride in full look — ideally getting-ready or pre-ceremony. Soft window light. Lower third darker for text overlay. |
| **Orientation** | Landscape 16∶9 |
| **Subject** | Real bridal client (released) — South Indian traditional or contemporary fusion |
| **Mood** | Anticipation, beauty, intimacy |
| **Dimensions** | **3840 × 2160 px** |

### 6.2 Bridal packages section

No images on package cards — typography and inclusions only.

### 6.3 Bridal portfolio grid (×8 minimum)

| Slot | Image key | Purpose | Composition | Orientation | Subject | Mood | Dimensions |
|------|-----------|---------|-------------|-------------|---------|------|------------|
| 1 | `gallery.bridal1` | Traditional bridal showcase | Full face + jewellery + hair | Square | South Indian bridal | Regal | **2400 × 2400 px** |
| 2 | `gallery.bridal2` | Hair + makeup ensemble | Three-quarter, attire visible | Square | Bridal styling | Elegant | **2400 × 2400 px** |
| 3 | `heroBridal` | Hero bridal portrait | Editorial bridal portrait | Square | Complete look | Luminous | **2400 × 2400 px** |
| 4 | `beforeAfter.after` | Post-makeup glow | Close portrait | Square | Bridal face | Radiant | **2400 × 2400 px** |
| 5–8 | Additional bridal | Portfolio depth | Mix: candid getting-ready, dupatta drape, mehndi complement, reception look | Square | Various bridal moments | Authentic | **2400 × 2400 px** |

### 6.4 Before & after slider (×2 — must be same frame)

| Field | Specification |
|-------|---------------|
| **Image keys** | `beforeAfter.before` + `beforeAfter.after` |
| **Purpose** | Proof of bridal transformation; interactive slider |
| **Composition** | **Identical framing** — same bride, same pose, same crop. Before: clean skin, no makeup. After: full bridal makeup + hair. Face fills 70% of frame. |
| **Orientation** | Square 1∶1 |
| **Subject** | Same bride, same session |
| **Mood** | Before: natural, rested. After: wedding-ready glow |
| **Dimensions** | **2000 × 2000 px** each, pixel-aligned |
| **Critical** | Shoot on tripod; mark floor position; identical head angle. Misalignment breaks the slider. |

### 6.5 FAQ / Inquiry / Testimonials (×2)

- FAQ and inquiry form: no images.
- Testimonials: same avatar requirements as **§1.6** (bridal clients preferred).

---

## 7. Gallery (`/gallery`, `/gallery/[category]`)

### 7.1 Page hero

Text-only. No photography required.

### 7.2 Full gallery — Recommended shot list (16+ images)

#### Hair (4–5 images)

| ID | Alt intent | Composition | Orientation | Subject | Mood | Dimensions |
|----|------------|-------------|-------------|---------|------|------------|
| hair-01 | Balayage transformation | Hair movement, colour dimension | Square | Balayage on Indian hair texture | Sun-kissed | **2400 × 2400 px** |
| hair-02 | Elegant updo | Back or ¾ view of updo | Square | Event/chignon styling | Sophisticated | **2400 × 2400 px** |
| hair-03 | Precision cut | Sharp bob/layers, clean perimeter | Square | Finished cut | Modern | **2400 × 2400 px** |
| hair-04 | Copper/colour tone | Rich tone in salon light | Square | Colour result | Bold | **2400 × 2400 px** |
| hair-05 | Keratin shine | Sleek length, light reflection | Square | Smooth hair | Glossy | **2400 × 2400 px** |

#### Makeup (3–4 images)

| ID | Alt intent | Composition | Orientation | Subject | Mood | Dimensions |
|----|------------|-------------|-------------|---------|------|------------|
| makeup-01 | Evening party look | Full face, defined eye | Square | Party makeup | Glamorous | **2400 × 2400 px** |
| makeup-02 | Engagement soft glam | Soft focus, romantic | Square | Engagement client | Romantic | **2400 × 2400 px** |
| makeup-03 | Natural glow | Minimal, skin-focused | Square | No-makeup makeup | Fresh | **2400 × 2400 px** |
| makeup-04 | Artist at work | Hands + eye detail | Square | Application moment | Behind scenes | **2400 × 2400 px** |

#### Bridal (4–5 images)

| ID | Alt intent | Composition | Orientation | Subject | Mood | Dimensions |
|----|------------|-------------|-------------|---------|------|------------|
| bridal-01 | Traditional South Indian | Full jewellery + kanjeevaram | Square | Temple/traditional bride | Regal | **2400 × 2400 px** |
| bridal-02 | Hair + makeup | ¾ portrait, flowers in hair | Square | Bridal ensemble | Romantic | **2400 × 2400 px** |
| bridal-03 | Complete ensemble | Full length or seated | Square | Ready for mandap | Celebratory | **2400 × 2400 px** |
| bridal-04 | Getting ready | Candid mirror moment | Square | Pre-ceremony | Intimate | **2400 × 2400 px** |
| bridal-05 | Reception look | Evening bridal / lighter look | Square | Second look | Modern | **2400 × 2400 px** |

#### Interior (4 images)

| ID | Alt intent | Composition | Orientation | Subject | Mood | Dimensions |
|----|------------|-------------|-------------|---------|------|------------|
| interior-01 | Reception | Wide, welcoming | Square or 16∶9 | Reception desk + seating | Inviting | **2400 × 2400 px** |
| interior-02 | Styling stations | Symmetrical mirror row | Square | Stations prepared | Impeccable | **2400 × 2400 px** |
| interior-03 | Ambient lighting | Warm light, depth | Square | Salon atmosphere | Calm | **2400 × 2400 px** |
| interior-04 | Product display | Curated retail shelf | Square | Professional products | Premium | **2400 × 2400 px** |

*Gallery lightbox displays full resolution — supply highest practical quality.*

---

## 8. Reviews (`/reviews`)

### 8.1 Page hero

Text-only. No photography required.

### 8.2 Testimonial avatars (×6)

| Field | Specification |
|-------|---------------|
| **Image keys** | `testimonials[0–5]` |
| **Purpose** | Credibility alongside quoted reviews |
| **Composition** | Consistent headshot style across all six — same background, lighting, crop |
| **Orientation** | Square |
| **Subject** | Real clients with signed release; mix of bridal, hair, and skin service clients |
| **Mood** | Genuine, warm, diverse representation of Hyderabad clientele |
| **Dimensions** | **400 × 400 px** (supply at 800 × 800 for retina) |

### 8.3 Google review cards

No images — star rating and text only.

---

## 9. Contact (`/contact`)

### 9.1 Page hero

Text-only. No photography required.

### 9.2 Map section

Google Maps embed — no custom photography. Optional future enhancement: exterior storefront photo.

| Field | Specification |
|-------|---------------|
| **Purpose** | Help clients locate the Jubilee Hills studio |
| **Composition** | Daytime exterior, signage readable, entrance inviting |
| **Orientation** | Landscape 16∶9 |
| **Subject** | Luxe Studio storefront, Road No. 36 |
| **Mood** | Approachable, easy to find |
| **Dimensions** | **1920 × 1080 px** |

---

## 10. Book appointment (`/book-appointment`)

No images — form wizard only. No photography required.

---

## 11. Legal pages (`/legal/*`)

No images required.

---

# Recommended Shoot Schedule

For efficiency, batch photography into **four sessions**:

| Session | Duration | Deliverables |
|---------|----------|--------------|
| **A — Interior & brand** | Half day | Hero backgrounds, salon interior set, environment grid, product detail |
| **B — Hair & skin** | Full day | Category cards, 5 hair services, 3 skin services, hair gallery |
| **C — Makeup & spa** | Full day | Makeup category, party/engagement looks, spa rituals, social strip |
| **D — Bridal** | Full day + trial | Bridal hero, portfolio set, before/after pair, bridal gallery, getting-ready candids |

---

# Delivery Checklist

Before handoff to development, confirm:

- [ ] All files named per convention (`luxe-{category}-{descriptor}-{orientation}.jpg`)
- [ ] Model releases on file for every identifiable person
- [ ] Before/after pair shot with identical framing
- [ ] Skin tones accurate and consistent across set
- [ ] No competitor logos or unlicensed product labels prominent
- [ ] Heroes supplied at 3840 px wide minimum
- [ ] Gallery images at 2400 px minimum
- [ ] Team portraits consistent style (4 subjects)
- [ ] Testimonial avatars consistent style (6 subjects)
- [ ] Images mapped to `src/lib/images.ts` keys (see developer handoff table below)

---

# Developer Handoff — Image key mapping

Replace URLs in `src/lib/images.ts`:

| Key | Used on |
|-----|---------|
| `hero` | Homepage hero background |
| `heroBridal` | Bridal hero, bridal highlight, bridal makeup service, gallery |
| `salonInterior` | About hero bg, about story, environment grid |
| `salonDetail` | Homepage about, environment detail |
| `founder` | About founder section, team lead |
| `categories.hair` | Hair category card, haircut, hair spa services |
| `categories.skin` | Skin category card, facial, cleanup, detan |
| `categories.makeup` | Makeup category card, gallery |
| `categories.spa` | Spa category card, head/body spa |
| `gallery.hair1` | Colour, keratin, hair gallery |
| `gallery.hair2` | Styling service, hair gallery |
| `gallery.makeup1` | Party makeup, social strip, makeup gallery |
| `gallery.makeup2` | Engagement makeup, makeup gallery |
| `gallery.bridal1` | Bridal gallery |
| `gallery.bridal2` | Bridal gallery |
| `gallery.interior1` | Interior gallery, environment |
| `gallery.interior2` | Interior gallery, environment |
| `team[0–2]` | About team section |
| `testimonials[0–5]` | Homepage, reviews, bridal testimonials |
| `beforeAfter.before` | Bridal before/after slider |
| `beforeAfter.after` | Bridal before/after slider, gallery |

---

*Document version 1.0 — Luxe Studio Salon & Spa website. Aligns with `src/lib/images.ts` and current page structure.*

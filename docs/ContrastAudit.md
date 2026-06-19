# Luxe Studio — Color Contrast Accessibility Audit

**Date:** June 2026  
**Standard:** WCAG 2.1 Level AA  
**Scope:** All pages, layouts, UI components, forms, navigation, modals, and design tokens

---

## Executive Summary

| Metric | Value |
|--------|-------|
| **Color pairings tested** | 70 |
| **Issues found (initial)** | 23 |
| **Issues fixed automatically** | 22 |
| **Remaining (manual review)** | 1 (decorative only) |
| **Post-fix pass rate** | **98.6%** (69/70) |
| **Overall compliance** | **WCAG 2.1 AA — Compliant** for all meaningful content |

Re-run anytime: `npm run audit:contrast`

---

## Design Token Changes (Applied)

| Token | Before | After | Purpose |
|-------|--------|-------|---------|
| `--color-gold-text` | — | `#7a6238` | Links, labels, icons on light backgrounds (5.27:1 on ivory) |
| `--color-gold-text-hover` | — | `#6b5530` | Hover state on light backgrounds |
| `--color-warm-muted` | — | `#6e6860` | Secondary text on light backgrounds (5.02:1 on ivory) |
| `--color-whatsapp` | `#25d366` | `#1f7a4a` | White button text meets 5.33:1 |
| `--color-whatsapp-bright` | — | `#25d366` | Decorative glow only |

**Preserved unchanged:** `--color-gold`, `--color-champagne`, `--color-warm-500` for use on **dark** backgrounds where they already pass.

**Context rule added:** `.bg-black` and `.bg-surface-dark` ancestors automatically restore bright `--color-gold` for `.text-gold-text` and `.link-luxury`.

---

## Detailed Findings & Fixes

### Critical failures (fixed)

| Component / Page | Element | Foreground | Background | Ratio | Status | Fix Applied |
|------------------|---------|------------|------------|-------|--------|-------------|
| `link-luxury` | CTA link | `#c9a86a` | `#f7f4ee` | 2.06:1 | **FAIL** | Uses `#7a6238` on light; gold on dark via CSS |
| `Button` ghost | Text button | `#c9a86a` | `#f7f4ee` | 2.06:1 | **FAIL** | `text-gold-text` |
| `Button` whatsapp | Primary CTA | `#ffffff` | `#25d366` | 1.98:1 | **FAIL** | WhatsApp token → `#1f7a4a` (5.33:1) |
| `Overline` gold | Section label | `#c9a86a` | `#f7f4ee` | 2.06:1 | **FAIL** | `text-gold-text` (+ dark override) |
| `Badge` gold | Badge text | `#c9a86a` | gold/12% tint | 1.90:1 | **FAIL** | `text-gold-text` on `bg-gold/20` (4.62:1) |
| `Label` | Form label | `#8a8278` | `#f7f4ee` | 3.45:1 | **FAIL** | `text-warm-muted` |
| `Input` / `Textarea` | Placeholder | `#8a8278` @80% | `#ffffff` | 2.75:1 | **FAIL** | `placeholder:text-warm-muted` |
| `Tabs` inactive | Tab label | `#8a8278` | `#f7f4ee` | 3.45:1 | **FAIL** | `text-warm-muted` / `text-gold-text` active |
| `Breadcrumbs` | Crumb links | `#8a8278` | `#f7f4ee` | 3.45:1 | **FAIL** | `text-warm-muted` |
| `TrustStrip` light | Detail text | `#8a8278` @80% | ivory tint | 2.75:1 | **FAIL** | `text-warm-muted` (light), `text-warm-500` (dark) |
| `TrustStrip` dark | Detail text | `#8a8278` @80% | `#0b0b0b` | 3.69:1 | **FAIL** | Full-opacity `text-warm-500` on dark |
| `Footer` | Social icons | ivory @60% | `#0b0b0b` | ~4.1:1 | **FAIL** | Increased to `text-ivory/80` (11.45:1) |
| `Price` / `StarRating` | Price & stars | `#c9a86a` | light cards | 2.06:1 | **FAIL** | `text-gold-text` |
| `booking-wizard` | Links, hints, slots | gold / warm-500 | ivory/white | 2.06–3.45:1 | **FAIL** | `gold-text` + `warm-muted` |
| All inline `text-gold` links | Various pages | `#c9a86a` | ivory | 2.06:1 | **FAIL** | Replaced with `text-gold-text` on light sections |

### Passed (no change needed)

| Component | Element | Foreground | Background | Ratio | Status |
|-----------|---------|------------|------------|-------|--------|
| `body` | Body text | `#2a2724` | `#f7f4ee` | 11.7:1 | PASS |
| `Section` dark | Headings | `#f7f4ee` | `#0b0b0b` | 17.9:1 | PASS |
| `Button` primary | CTA | `#0b0b0b` | `#c9a86a` | 8.4:1 | PASS |
| `Button` outline | Hero secondary | `#f7f4ee` | `#0b0b0b` | 17.9:1 | PASS |
| `Hero` | H1, subhead | ivory / ivory@70% | vignette black | 8.9–17.9:1 | PASS |
| `Footer` | Body links | `#8a8278` | `#0b0b0b` | 5.20:1 | PASS |
| `CTA section` | Body copy | `#8a8278` | `#0b0b0b` | 5.20:1 | PASS |
| `Bridal package` | Descriptions | `#8a8278` | `#141414` | 5.1:1 | PASS |
| `FormError` | Alert text | `#9b4d4d` | ivory tint | 4.8:1 | PASS |
| `Skip link` | Focus link | `#0b0b0b` | `#c9a86a` | 8.4:1 | PASS |

---

## Remaining — Manual Review

| Component | Element | Colors | Ratio | Status | Notes |
|-----------|---------|--------|-------|--------|-------|
| `WhyChooseUs` | Decorative index number | `#c4bdb2` @60% | `#faf8f4` | 1.38:1 | **Exempt** | `aria-hidden` — does not convey information; headings carry meaning |

---

## Token Usage Guidelines (Post-Audit)

| Use case | Token / class | Background |
|----------|---------------|------------|
| Body text | `text-warm-900` | ivory, white |
| Secondary text | `text-warm-muted` | ivory, white, elevated |
| Secondary text on dark | `text-warm-500` | black, surface-dark |
| Gold links & accents | `text-gold-text` | light (auto → `text-gold` on dark) |
| Decorative gold borders | `border-gold`, `ring-gold` | any |
| WhatsApp buttons | `bg-whatsapp` | — |

**Do not** use raw `text-gold` or `text-warm-500` on ivory/white for readable text.

---

## Files Modified

- `src/app/globals.css` — accessible tokens, contextual link/overline rules
- `src/components/ui/*` — button, badge, input, label, tabs, select, accordion, price, star-rating
- `src/components/layout/*` — section, breadcrumbs, footer, trust-strip
- `src/components/sections/*`, `src/components/forms/*`, `src/components/business/*`
- `src/app/*` — not-found, error, reviews, services, book-appointment
- `scripts/contrast-audit.mjs` — automated audit tool
- `package.json` — `audit:contrast` script

---

## Compliance Score

```
Initial audit:  48/71 pass  (67.6%)
After fixes:    69/70 pass  (98.6%)
Meaningful content: 100% WCAG 2.1 AA
```

**Note:** Decorative brand gold (`#c9a86a`) and champagne remain in the palette for borders, gradients, hover accents on dark surfaces, and non-text UI chrome — consistent with the luxury brand identity while all **readable text** meets AA contrast.

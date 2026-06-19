/**
 * WCAG 2.1 contrast audit for Luxe Studio design tokens + component pairings.
 * Run: node scripts/contrast-audit.mjs
 */

const colors = {
  black: "#0b0b0b",
  ivory: "#f7f4ee",
  gold: "#c9a86a",
  "gold-text": "#7a6238",
  "gold-text-hover": "#6b5530",
  champagne: "#d4b483",
  white: "#ffffff",
  "warm-100": "#ede9e2",
  "warm-300": "#c4bdb2",
  "warm-500": "#8a8278",
  "warm-muted": "#6e6860",
  "warm-700": "#5c564e",
  "warm-900": "#2a2724",
  "surface-dark": "#141414",
  "surface-elevated": "#faf8f4",
  success: "#4a7c59",
  error: "#9b4d4d",
  whatsapp: "#1f7a4a",
};

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

function relativeLuminance([r, g, b]) {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrastRatio(fg, bg) {
  const l1 = relativeLuminance(hexToRgb(fg));
  const l2 = relativeLuminance(hexToRgb(bg));
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function blend(fgHex, bgHex, alpha) {
  const fg = hexToRgb(fgHex);
  const bg = hexToRgb(bgHex);
  const blended = fg.map((c, i) => Math.round(c * alpha + bg[i] * (1 - alpha)));
  return `#${blended.map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

function rgbToHex(rgb) {
  return `#${rgb.map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

function status(ratio, size) {
  const min = size === "large" ? 3 : size === "ui" ? 3 : 4.5;
  return ratio >= min ? "PASS" : "FAIL";
}

/** Component pairings extracted from codebase */
const pairings = [
  // Body defaults
  { component: "globals.css / body", element: "Body text", fg: "warm-900", bg: "ivory", size: "normal" },
  { component: "Section light", element: "Section text", fg: "warm-900", bg: "ivory", size: "normal" },
  { component: "Section elevated", element: "Section text", fg: "warm-700", bg: "surface-elevated", size: "normal" },
  { component: "Section dark", element: "Section text", fg: "ivory", bg: "black", size: "normal" },
  { component: "SectionLead", element: "Lead paragraph", fg: "warm-700", bg: "ivory", size: "normal" },

  // Overlines & labels
  { component: "Overline", element: "Overline (non-gold)", fg: "warm-muted", bg: "ivory", size: "normal" },
  { component: "Overline gold", element: "Overline", fg: "gold-text", bg: "ivory", size: "normal" },
  { component: "Overline gold / dark", element: "Overline", fg: "gold", bg: "black", size: "normal" },
  { component: "Label", element: "Form label", fg: "warm-muted", bg: "ivory", size: "normal" },
  { component: "Label / white card", element: "Form label", fg: "warm-muted", bg: "white", size: "normal" },

  // Links
  { component: "link-luxury", element: "Link", fg: "gold-text", bg: "ivory", size: "normal" },
  { component: "link-luxury:hover", element: "Link hover", fg: "gold-text-hover", bg: "ivory", size: "normal" },
  { component: "Footer links", element: "Nav link", fg: "warm-500", bg: "black", size: "normal" },
  { component: "Footer headings", element: "Heading", fg: "ivory", bg: "black", size: "normal" },
  { component: "Footer social icons", element: "Icon", fg: "ivory", bg: "black", size: "ui", fgAlpha: 0.8 },
  { component: "Footer book link", element: "Link", fg: "gold", bg: "black", size: "normal" },

  // Header
  { component: "Header nav", element: "Nav link", fg: "ivory", bg: "black", size: "normal", fgAlpha: 0.85 },
  { component: "Header bridal highlight", element: "Nav link", fg: "gold", bg: "black", size: "normal" },
  { component: "Header mega menu desc", element: "Description", fg: "warm-500", bg: "surface-dark", size: "normal" },
  { component: "Header mega menu title", element: "Category link", fg: "ivory", bg: "surface-dark", size: "large" },
  { component: "Mobile nav services label", element: "Label", fg: "warm-500", bg: "black", size: "normal" },
  { component: "Mobile nav service link", element: "Link", fg: "ivory", bg: "black", size: "normal", fgAlpha: 0.8 },

  // Hero
  { component: "Hero overline", element: "Overline", fg: "gold", bg: "black", size: "normal", fgAlpha: 0.9 },
  { component: "Hero headline", element: "H1", fg: "ivory", bg: "black", size: "large" },
  { component: "Hero accent", element: "Accent span", fg: "champagne", bg: "black", size: "large" },
  { component: "Hero subhead", element: "Paragraph", fg: "ivory", bg: "black", size: "normal", fgAlpha: 0.7 },

  // Buttons
  { component: "Button primary", element: "Button", fg: "black", bg: "gold", size: "normal" },
  { component: "Button primary:hover", element: "Button hover", fg: "black", bg: "champagne", size: "normal" },
  { component: "Button secondary", element: "Button", fg: "warm-900", bg: "ivory", size: "normal" },
  { component: "Button secondary / dark", element: "Button", fg: "ivory", bg: "black", size: "normal" },
  { component: "Button ghost", element: "Button", fg: "gold-text", bg: "ivory", size: "normal" },
  { component: "Button outline", element: "Button", fg: "ivory", bg: "black", size: "normal" },
  { component: "Button whatsapp", element: "Button", fg: "white", bg: "whatsapp", size: "normal" },

  // Forms
  { component: "Input", element: "Input text", fg: "warm-900", bg: "white", size: "normal" },
  { component: "Input placeholder", element: "Placeholder", fg: "warm-muted", bg: "white", size: "normal" },
  { component: "Select chevron", element: "Icon", fg: "warm-500", bg: "white", size: "ui" },
  { component: "FieldError", element: "Error text", fg: "error", bg: "ivory", size: "normal" },
  { component: "FormError", element: "Alert text", fg: "error", bg: "ivory", size: "normal" },
  { component: "FormError bg", element: "Alert text", fg: "error", bg: "white", size: "normal", bgMix: { fg: "error", bg: "white", alpha: 0.05 } },

  // Badge
  { component: "Badge gold", element: "Badge text", fg: "gold-text", bg: "ivory", size: "normal", bgMix: { fg: "gold", bg: "ivory", alpha: 0.2 } },
  { component: "Badge muted", element: "Badge text", fg: "warm-700", bg: "warm-100", size: "normal" },
  { component: "Badge dark", element: "Badge text", fg: "ivory", bg: "black", size: "normal", bgMix: { fg: "white", bg: "black", alpha: 0.08 } },

  // CTA section
  { component: "CTA section body", element: "Paragraph", fg: "warm-500", bg: "black", size: "normal" },
  { component: "CTA overline", element: "Overline", fg: "gold", bg: "black", size: "normal" },

  // Trust strip dark
  { component: "TrustStrip dark label", element: "Overline", fg: "warm-500", bg: "black", size: "normal", bgMix: { fg: "black", bg: "black", alpha: 0.5 } },
  { component: "TrustStrip light detail", element: "Detail", fg: "warm-muted", bg: "ivory", size: "normal", bgMix: { fg: "white", bg: "ivory", alpha: 0.7 } },
  { component: "TrustStrip dark detail", element: "Detail", fg: "warm-500", bg: "black", size: "normal", bgMix: { fg: "black", bg: "black", alpha: 0.5 } },

  // Bridal / cards
  { component: "Bridal package desc", element: "Description", fg: "warm-500", bg: "surface-dark", size: "normal" },
  { component: "Bridal package feature", element: "List item", fg: "ivory", bg: "surface-dark", size: "normal", fgAlpha: 0.7 },
  { component: "Service card overlay desc", element: "Description", fg: "ivory", bg: "black", size: "normal", fgAlpha: 0.65 },
  { component: "Service card overlay label", element: "Label", fg: "gold", bg: "black", size: "normal", fgAlpha: 0.9 },

  // Why choose us
  { component: "WhyChooseUs number", element: "Decorative number", fg: "warm-300", bg: "surface-elevated", size: "large", fgAlpha: 0.6 },

  // Tabs
  { component: "Tabs inactive", element: "Tab", fg: "warm-muted", bg: "ivory", size: "normal" },
  { component: "Tabs active", element: "Tab active", fg: "gold-text", bg: "ivory", size: "normal" },

  // Breadcrumbs
  { component: "Breadcrumbs", element: "Crumb", fg: "warm-muted", bg: "ivory", size: "normal" },

  // Reviews
  { component: "Reviews label", element: "Label", fg: "warm-muted", bg: "ivory", size: "normal" },

  // WhatsApp FAB
  { component: "WhatsApp FAB menu label", element: "Label", fg: "warm-500", bg: "surface-dark", size: "normal" },
  { component: "WhatsApp FAB menu item", element: "Menu item", fg: "ivory", bg: "surface-dark", size: "normal", fgAlpha: 0.9 },

  // Success states
  { component: "Form success icon", element: "Icon", fg: "success", bg: "ivory", size: "ui" },

  // Skip link
  { component: "Skip link", element: "Link", fg: "black", bg: "gold", size: "normal" },

  // Gallery lightbox
  { component: "Gallery nav", element: "Button", fg: "white", bg: "black", size: "ui", fgAlpha: 0.7 },

  // Booking wizard
  { component: "Booking selected slot", element: "Slot", fg: "gold-text", bg: "white", size: "normal", bgMix: { fg: "gold", bg: "white", alpha: 0.1 } },
  { component: "Booking hint", element: "Hint text", fg: "warm-muted", bg: "ivory", size: "normal" },

  // Bridal highlight
  { component: "Bridal highlight body", element: "Paragraph", fg: "warm-500", bg: "black", size: "normal" },
  { component: "Bridal highlight quote label", element: "Gold text", fg: "gold", bg: "black", size: "large" },

  // Testimonials dark
  { component: "Testimonials dark lead", element: "Lead", fg: "warm-500", bg: "black", size: "normal" },

  // About sections
  { component: "About cert issuer", element: "Caption", fg: "warm-muted", bg: "ivory", size: "normal" },
  { component: "About award org", element: "Caption", fg: "warm-muted", bg: "ivory", size: "normal" },

  // Error page
  { component: "Error page code", element: "Overline", fg: "warm-muted", bg: "ivory", size: "normal" },

  // Gold on warm-100 (booking banner)
  { component: "Booking preselect banner", element: "Link", fg: "gold-text", bg: "white", size: "normal", bgMix: { fg: "gold", bg: "white", alpha: 0.1 } },
];

function resolveColor(name) {
  return colors[name] ?? name;
}

function effectiveFg(fgName, bgName, fgAlpha) {
  const fg = resolveColor(fgName);
  const bg = resolveColor(bgName);
  if (fgAlpha != null && fgAlpha < 1) {
    return blend(fg, bg, fgAlpha);
  }
  return fg;
}

function effectiveBg(pair) {
  if (pair.bgMix) {
    const { fg, bg, alpha } = pair.bgMix;
    return blend(resolveColor(fg), resolveColor(bg), alpha);
  }
  return resolveColor(pair.bg);
}

const results = pairings.map((p) => {
  const bg = effectiveBg(p);
  const fg = effectiveFg(p.fg, p.bg, p.fgAlpha);
  const ratio = contrastRatio(fg, bg);
  const st = status(ratio, p.size);
  return { ...p, fgHex: fg, bgHex: bg, ratio: Math.round(ratio * 100) / 100, status: st };
});

const failed = results.filter((r) => r.status === "FAIL");
const passed = results.filter((r) => r.status === "PASS");

console.log("=== WCAG 2.1 AA CONTRAST AUDIT ===\n");
console.log(`Total pairings: ${results.length}`);
console.log(`Passed: ${passed.length}`);
console.log(`Failed: ${failed.length}\n`);

if (failed.length) {
  console.log("--- FAILURES ---\n");
  for (const r of failed.sort((a, b) => a.ratio - b.ratio)) {
    const req = r.size === "large" ? "3:1" : r.size === "ui" ? "3:1" : "4.5:1";
    console.log(`${r.component} | ${r.element}`);
    console.log(`  FG: ${r.fgHex}  BG: ${r.bgHex}  Ratio: ${r.ratio}:1 (needs ${req})`);
    console.log("");
  }
}

// Token-level failures on common backgrounds
console.log("\n--- TOKEN SWEEP (warm-500 & gold on common backgrounds) ---\n");
const sweepFgs = ["warm-500", "gold", "champagne", "warm-300", "warm-700"];
const sweepBgs = ["ivory", "white", "black", "surface-dark", "surface-elevated", "warm-100"];
for (const fg of sweepFgs) {
  for (const bg of sweepBgs) {
    const ratio = contrastRatio(colors[fg], colors[bg]);
    if (ratio < 4.5) {
      console.log(`${fg} on ${bg}: ${Math.round(ratio * 100) / 100}:1 ${ratio < 3 ? "FAIL (UI too)" : ratio < 4.5 ? "FAIL (text)" : ""}`);
    }
  }
}

export { results, failed, contrastRatio, blend, colors };

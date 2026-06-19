/**
 * End-to-end functionality audit — routes, APIs, data integrity.
 * Run: node scripts/e2e-audit.mjs [--base http://localhost:3000]
 */
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const base = process.argv.includes("--base")
  ? process.argv[process.argv.indexOf("--base") + 1]
  : "http://localhost:3000";

// Load .env.local for direct Supabase checks
try {
  const env = readFileSync(join(root, ".env.local"), "utf8");
  for (const line of env.split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq === -1) continue;
    const k = t.slice(0, eq).trim();
    let v = t.slice(eq + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'")))
      v = v.slice(1, -1);
    if (!process.env[k]) process.env[k] = v;
  }
} catch {}

const issues = [];
let tested = 0;
let passed = 0;

function issue(id, severity, feature, location, steps, expected, actual, cause, fix, applied = false) {
  issues.push({ id, severity, feature, location, steps, expected, actual, cause, fix, applied });
}

function pass() {
  tested++;
  passed++;
}

function fail() {
  tested++;
}

async function get(path, opts = {}) {
  const res = await fetch(`${base}${path}`, { redirect: "follow", ...opts });
  const text = await res.text();
  return { res, text };
}

async function postJson(path, body, headers = {}) {
  const res = await fetch(`${base}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
  let json = null;
  try {
    json = await res.json();
  } catch {}
  return { res, json };
}

const futureDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 30);
  return d.toISOString().slice(0, 10);
};

const routes = [
  "/",
  "/about",
  "/services",
  "/services/hair",
  "/services/hair/haircut",
  "/services/skin",
  "/services/makeup",
  "/services/spa",
  "/bridal",
  "/gallery",
  "/gallery/hair",
  "/gallery/bridal",
  "/reviews",
  "/contact",
  "/book-appointment",
  "/legal/privacy-policy",
  "/legal/terms-of-service",
];

console.log(`\n=== E2E AUDIT — ${base} ===\n`);

// 1. Static routes
console.log("--- Page routes ---");
for (const route of routes) {
  try {
    const { res, text } = await get(route);
    if (res.status === 200 && text.length > 500 && !text.includes("Application error")) {
      console.log(`  OK  ${res.status}  ${route}`);
      pass();
    } else {
      console.log(`  FAIL ${res.status} ${route}`);
      fail();
      issue(
        `ROUTE-${route.replace(/\//g, "-") || "HOME"}`,
        res.status >= 500 ? "Critical" : "High",
        "Page load",
        route,
        `GET ${route}`,
        "200 with HTML content",
        `${res.status}, ${text.length} bytes`,
        "Route error or empty response"
      );
    }
  } catch (e) {
    console.log(`  ERR ${route}: ${e.message}`);
    fail();
    issue(`ROUTE-ERR-${route}`, "Critical", "Page load", route, `GET ${route}`, "200", e.message, "Server not running?");
  }
}

// 404 page
const nf = await get("/this-page-does-not-exist-xyz");
if (nf.res.status === 404) {
  console.log("  OK  404  custom not-found");
  pass();
} else {
  fail();
  issue("ROUTE-404", "Medium", "Not found", "/unknown", "GET unknown path", "404", String(nf.res.status), "Missing not-found");
}

// 2. API — valid payloads
console.log("\n--- API success paths ---");
const tomorrow = futureDate();

const apiTests = [
  {
    name: "contact",
    path: "/api/contact",
    body: { name: "Audit Test", phone: "9876543210", serviceInterest: "hair", website: "" },
  },
  {
    name: "appointments",
    path: "/api/appointments",
    body: {
      serviceSlug: "haircut",
      preferredDate: tomorrow,
      preferredTime: "10:00 AM",
      customerName: "Audit Test",
      customerPhone: "9876543210",
      website: "",
    },
  },
  {
    name: "bridal-inquiries",
    path: "/api/bridal-inquiries",
    body: {
      name: "Audit Test",
      phone: "9876543210",
      weddingDate: tomorrow,
      packageInterest: "signature",
      eventType: "wedding",
      website: "",
    },
  },
  {
    name: "service-inquiries",
    path: "/api/service-inquiries",
    body: {
      serviceSlug: "haircut",
      name: "Audit Test",
      phone: "9876543210",
      message: "E2E audit test message for service inquiry.",
      website: "",
    },
  },
];

const createdIds = [];

for (const t of apiTests) {
  const { res, json } = await postJson(t.path, t.body, {
    Origin: "http://localhost:3000",
  });
  if (res.status === 201 && json?.success) {
    console.log(`  OK  201  ${t.path}`);
    pass();
    if (json.data?.id) createdIds.push({ table: t.name, id: json.data.id });
  } else if (res.status === 403 && json?.error?.code === "FORBIDDEN") {
    console.log(`  FAIL 403  ${t.path} (Origin blocked)`);
    fail();
    issue(
      "API-ORIGIN-LOCAL",
      "High",
      "Form API",
      "middleware.ts + .env.local",
      "POST from localhost with ALLOWED_ORIGINS set to production only",
      "201 on local dev",
      "403 FORBIDDEN",
      "ALLOWED_ORIGINS excludes http://localhost:3000",
      "Add http://localhost:3000 to ALLOWED_ORIGINS in .env.local for dev"
    );
  } else {
    console.log(`  FAIL ${res.status} ${t.path}`, json?.error?.message ?? "");
    fail();
    issue(
      `API-${t.name}`,
      "Critical",
      "Form API",
      t.path,
      `POST valid payload`,
      "201",
      `${res.status} ${json?.error?.message ?? ""}`,
      "API or database failure"
    );
  }
}

// 3. API validation
console.log("\n--- API validation ---");
const invalid = await postJson("/api/contact", { name: "", phone: "bad", serviceInterest: "hair", website: "" });
if (invalid.res.status === 422) {
  console.log("  OK  422  validation errors");
  pass();
} else {
  fail();
  issue("API-VALIDATION", "Medium", "Validation", "/api/contact", "POST invalid", "422", String(invalid.res.status), "Validation not enforced");
}

const spam = await postJson("/api/contact", {
  name: "Bot",
  phone: "9876543210",
  serviceInterest: "hair",
  website: "http://spam.com",
});
if (spam.res.status === 400 && spam.json?.error?.code === "SPAM_DETECTED") {
  console.log("  OK  400  honeypot (handler)");
  pass();
} else if (spam.res.status === 422) {
  console.log("  OK  422  honeypot (schema rejects filled field)");
  pass();
} else {
  fail();
  issue("API-HONEYPOT", "High", "Spam protection", "/api/contact", "Fill honeypot", "400 SPAM_DETECTED", String(spam.res.status), "Honeypot bypass");
}

// 4. Origin guard production simulation
console.log("\n--- Security: origin guard ---");
const evil = await postJson(
  "/api/contact",
  { name: "X", phone: "9876543210", serviceInterest: "hair", website: "" },
  { Origin: "https://evil.example.com" }
);
if (process.env.ALLOWED_ORIGINS?.includes("luxe-studio")) {
  if (evil.res.status === 403) {
    console.log("  OK  403  blocks foreign origin");
    pass();
  } else {
    fail();
    issue("SEC-ORIGIN", "Critical", "CORS", "middleware", "POST from evil origin", "403", String(evil.res.status), "Origin guard not working");
  }
} else {
  console.log("  SKIP origin test (ALLOWED_ORIGINS not set to production)");
}

// 5. Sitemap & robots
console.log("\n--- SEO routes ---");
for (const p of ["/sitemap.xml", "/robots.txt"]) {
  const { res } = await get(p);
  if (res.status === 200) {
    console.log(`  OK  ${p}`);
    pass();
  } else {
    fail();
    issue(`SEO-${p}`, "Medium", "SEO", p, `GET ${p}`, "200", String(res.status), "Missing SEO file");
  }
}

// 6. Bridal package URL bug check (static code)
const bridalCard = readFileSync(join(root, "src/components/business/bridal-package-card.tsx"), "utf8");
if (bridalCard.includes("#inquiry?package=")) {
  issue(
    "BRIDAL-PKG-URL",
    "High",
    "Bridal package CTA",
    "bridal-package-card.tsx",
    "Click package Book CTA",
    "Package pre-selected in inquiry form",
    "Query param in hash fragment — package not read",
    "href uses /bridal#inquiry?package= instead of /bridal?package=#inquiry",
    "Change to /bridal?package={id}#inquiry",
    false
  );
  console.log("  FAIL bridal package URL pattern (hash before query)");
  fail();
} else {
  console.log("  OK  bridal package URL pattern");
  pass();
}

// Cleanup Supabase test rows if configured
if (createdIds.length && process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
  const { createClient } = await import("@supabase/supabase-js");
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const tableMap = {
    contact: "contact_submissions",
    appointments: "appointments",
    "bridal-inquiries": "bridal_inquiries",
    "service-inquiries": "service_inquiries",
  };
  for (const { table, id } of createdIds) {
    const tbl = tableMap[table];
    if (tbl) await sb.from(tbl).delete().eq("id", id);
  }
  console.log(`\n  Cleaned ${createdIds.length} audit test row(s) from Supabase`);
}

// Summary
const critical = issues.filter((i) => i.severity === "Critical").length;
const high = issues.filter((i) => i.severity === "High").length;
const score = tested ? Math.round((passed / tested) * 100) : 0;

console.log("\n=== SUMMARY ===");
console.log(`Tests run: ${tested}`);
console.log(`Passed: ${passed}`);
console.log(`Failed: ${tested - passed}`);
console.log(`Issues logged: ${issues.length} (Critical: ${critical}, High: ${high})`);
console.log(`Health score: ${score}%`);

if (issues.length) {
  console.log("\n--- ISSUES ---");
  for (const i of issues) {
    console.log(`[${i.severity}] ${i.id} — ${i.feature} @ ${i.location}`);
    console.log(`  Actual: ${i.actual}`);
    if (i.fix) console.log(`  Fix: ${i.fix}`);
  }
}

process.exit(issues.some((i) => i.severity === "Critical" && !i.applied) ? 1 : 0);

/**
 * Full project audit — pages, APIs, auth, admin, CMS tables, env.
 * Run: node scripts/full-audit.mjs [--base http://localhost:3000]
 */
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const base = process.argv.includes("--base")
  ? process.argv[process.argv.indexOf("--base") + 1]
  : "http://localhost:3000";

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

const results = [];

function record(area, name, ok, detail = "") {
  results.push({ area, name, ok, detail });
  const mark = ok ? "PASS" : "FAIL";
  console.log(`  ${mark}  ${name}${detail ? ` — ${detail}` : ""}`);
}

async function get(path) {
  const res = await fetch(`${base}${path}`, { redirect: "follow" });
  return { res, text: await res.text() };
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

console.log(`\n=== FULL PROJECT AUDIT — ${base} ===\n`);

// --- ENV ---
console.log("--- Environment ---");
record(
  "Env",
  "NEXT_PUBLIC_SUPABASE_URL",
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL?.startsWith("https://"))
);
record(
  "Env",
  "SUPABASE_SERVICE_ROLE_KEY",
  Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY?.startsWith("eyJ"))
);
record(
  "Env",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.startsWith("eyJ"))
);
record("Env", "ALLOWED_ORIGINS includes localhost", (process.env.ALLOWED_ORIGINS ?? "").includes("localhost"));
record("Env", "SMTP configured", Boolean(process.env.SMTP_HOST && process.env.SMTP_USER));
record("Env", "ADMIN_EMAIL set", Boolean(process.env.ADMIN_EMAIL));

// --- SUPABASE ---
console.log("\n--- Supabase tables ---");
const sb =
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
    ? createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
    : null;

const tables = [
  "contact_submissions",
  "appointments",
  "bridal_inquiries",
  "service_inquiries",
  "api_rate_limits",
  "service_categories",
  "services",
  "gallery_images",
  "staff_members",
  "business_settings",
  "profiles",
];

if (sb) {
  for (const t of tables) {
    const { error } = await sb.from(t).select("id").limit(1);
    record("DB", `table ${t}`, !error, error?.message ?? "");
  }

  const { count: svcCount } = await sb
    .from("services")
    .select("id", { count: "exact", head: true })
    .eq("status", "active");
  record("DB", "active services seeded", (svcCount ?? 0) > 0, `count=${svcCount ?? 0}`);

  const { count: adminCount } = await sb
    .from("profiles")
    .select("id", { count: "exact", head: true })
    .eq("role", "admin");
  record("DB", "admin profile exists", (adminCount ?? 0) > 0, `count=${adminCount ?? 0}`);

  const { data: authData, error: authErr } = await sb.auth.signInWithPassword({
    email: process.env.ADMIN_EMAIL ?? "",
    password: process.env.ADMIN_INITIAL_PASSWORD ?? "",
  });
  record(
    "Auth",
    "admin password login",
    !authErr && Boolean(authData.session),
    authErr?.message ?? ""
  );
} else {
  record("DB", "supabase client", false, "missing env");
}

// --- PUBLIC PAGES ---
console.log("\n--- Public pages ---");
const publicRoutes = [
  "/",
  "/about",
  "/services",
  "/services/hair",
  "/services/hair/haircut",
  "/services/hair/styling",
  "/bridal",
  "/gallery",
  "/gallery/hair",
  "/reviews",
  "/contact",
  "/book-appointment",
  "/legal/privacy-policy",
  "/legal/terms-of-service",
];

for (const route of publicRoutes) {
  try {
    const { res, text } = await get(route);
    record(
      "Pages",
      route,
      res.status === 200 && text.length > 500 && !text.includes("Application error"),
      `status=${res.status}`
    );
  } catch (e) {
    record("Pages", route, false, e.message);
  }
}

// --- AUTH PAGES ---
console.log("\n--- Auth & portal pages ---");
for (const route of [
  "/auth/login",
  "/auth/login?next=/admin",
  "/admin/login",
]) {
  const { res, text } = await get(route);
  const ok =
    res.status === 200 &&
    (text.includes("Sign in") || text.includes("Salon portal") || res.url.includes("/auth/login"));
  record("Auth", route, ok, `status=${res.status}`);
}

// Admin without session should redirect to login
const adminRes = await fetch(`${base}/admin`, { redirect: "manual" });
record(
  "Auth",
  "/admin redirects unauthenticated",
  adminRes.status === 307 || adminRes.status === 302,
  `status=${adminRes.status}`
);

// --- FORM APIs ---
console.log("\n--- Form APIs ---");
const origin = process.env.ALLOWED_ORIGINS?.split(",")[0]?.trim() || "http://localhost:3000";
const tomorrow = futureDate();
const apiTests = [
  {
    name: "POST /api/contact",
    path: "/api/contact",
    body: { name: "Audit Test", phone: "9876543210", serviceInterest: "hair", website: "" },
  },
  {
    name: "POST /api/appointments",
    path: "/api/appointments",
    body: {
      serviceSlug: "styling",
      preferredDate: tomorrow,
      preferredTime: "2:00 PM",
      customerName: "Audit Test",
      customerPhone: "9876543210",
      website: "",
    },
  },
  {
    name: "POST /api/bridal-inquiries",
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
    name: "POST /api/service-inquiries",
    path: "/api/service-inquiries",
    body: {
      serviceSlug: "styling",
      name: "Audit Test",
      phone: "9876543210",
      message: "Full audit test message for styling inquiry.",
      website: "",
    },
  },
];

const createdIds = [];
for (const t of apiTests) {
  const { res, json } = await postJson(t.path, t.body, { Origin: origin });
  const ok = res.status === 201 && json?.success;
  record("API", t.name, ok, ok ? "201" : `${res.status} ${json?.error?.message ?? ""}`);
  if (json?.data?.id) {
    const tableMap = {
      "/api/contact": "contact_submissions",
      "/api/appointments": "appointments",
      "/api/bridal-inquiries": "bridal_inquiries",
      "/api/service-inquiries": "service_inquiries",
    };
    createdIds.push({ table: tableMap[t.path], id: json.data.id });
  }
}

// Validation & honeypot
const invalid = await postJson("/api/contact", { name: "", phone: "bad", serviceInterest: "hair", website: "" }, { Origin: origin });
record("API", "validation rejects bad input", invalid.res.status === 422, `status=${invalid.res.status}`);

const spam = await postJson(
  "/api/contact",
  { name: "Bot", phone: "9876543210", serviceInterest: "hair", website: "http://spam.com" },
  { Origin: origin }
);
record(
  "API",
  "honeypot blocks spam",
  spam.res.status === 400 || spam.res.status === 422,
  `status=${spam.res.status}`
);

// --- ADMIN API (unauthenticated) ---
console.log("\n--- Admin API guards ---");
for (const path of [
  "/api/admin/services",
  "/api/admin/settings",
  "/api/admin/leads/status",
]) {
  const res = await fetch(`${base}${path}`, {
    method: path.includes("leads") ? "PATCH" : "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({}),
  });
  record("Admin", `${path} requires auth`, res.status === 401 || res.status === 403, `status=${res.status}`);
}

// --- SEO ---
console.log("\n--- SEO ---");
for (const p of ["/sitemap.xml", "/robots.txt"]) {
  const { res } = await get(p);
  record("SEO", p, res.status === 200, `status=${res.status}`);
}

// Cleanup
if (sb && createdIds.length) {
  for (const { table, id } of createdIds) {
    if (table && id) await sb.from(table).delete().eq("id", id);
  }
  console.log(`\n  Cleaned ${createdIds.length} test row(s) from Supabase`);
}

// Summary
const passed = results.filter((r) => r.ok).length;
const failed = results.filter((r) => !r.ok);
console.log("\n=== SUMMARY ===");
console.log(`Total: ${results.length} | Passed: ${passed} | Failed: ${failed.length}`);
if (failed.length) {
  console.log("\n--- FAILURES ---");
  for (const f of failed) {
    console.log(`  [${f.area}] ${f.name}${f.detail ? `: ${f.detail}` : ""}`);
  }
}
process.exit(failed.length ? 1 : 0);

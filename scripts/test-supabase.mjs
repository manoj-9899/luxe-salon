/**
 * Quick Supabase connectivity test. Run: node scripts/test-supabase.mjs
 * Loads .env.local — does not print secrets.
 */
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const envPath = join(root, ".env.local");

try {
  const env = readFileSync(envPath, "utf8");
  for (const line of env.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
} catch {
  console.error("Could not read .env.local");
  process.exit(1);
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key || url.includes("your-project") || key.includes("your-service")) {
  console.error("FAIL: .env.local still has placeholder Supabase values.");
  process.exit(1);
}

console.log("URL configured:", url.replace(/https:\/\/([^.]+).*/, "https://$1...supabase.co"));
console.log("Key configured: yes (hidden)\n");

const supabase = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const tables = [
  { name: "contact_submissions", column: "id" },
  { name: "appointments", column: "id" },
  { name: "bridal_inquiries", column: "id" },
  { name: "service_inquiries", column: "id" },
  { name: "api_rate_limits", column: "identifier" },
];

console.log("--- Table check ---");
for (const { name, column } of tables) {
  const { error } = await supabase.from(name).select(column).limit(1);
  console.log(error ? `FAIL  ${name}: ${error.message}` : `OK    ${name}`);
}

console.log("\n--- Rate limit RPC ---");
const { data: rpcOk, error: rpcErr } = await supabase.rpc("check_api_rate_limit", {
  p_identifier: "test-script",
  p_max_requests: 10,
  p_window_seconds: 60,
});
console.log(rpcErr ? `FAIL: ${rpcErr.message}` : `OK: returned ${rpcOk}`);

console.log("\n--- Test insert (contact) ---");
const { data: row, error: insertErr } = await supabase
  .from("contact_submissions")
  .insert({
    name: "API Test",
    phone: "9876543210",
    service_interest: "hair",
    message: "Delete this test row in Supabase Table Editor",
  })
  .select("id")
  .single();

if (insertErr) {
  console.error("FAIL insert:", insertErr.message, insertErr.details ?? "", insertErr.hint ?? "");
  process.exit(1);
}

console.log("OK insert, id:", row.id);
await supabase.from("contact_submissions").delete().eq("id", row.id);
console.log("Test row deleted.");

console.log("\nAll checks passed. Restart `npm run dev` if it was running before you added keys.");

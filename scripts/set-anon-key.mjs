/**
 * Paste your Supabase anon (public) key into .env.local
 * Usage: node scripts/set-anon-key.mjs eyJhbGciOi...
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const key = process.argv[2]?.trim();
if (!key || !key.startsWith("eyJ")) {
  console.error("Usage: node scripts/set-anon-key.mjs <anon-public-key>");
  console.error("");
  console.error("Get the key from:");
  console.error(
    "  https://supabase.com/dashboard/project/bnvzxwfpfzjppooiokob/settings/api"
  );
  console.error("  → Project API keys → anon → public");
  process.exit(1);
}

const envPath = resolve(process.cwd(), ".env.local");
if (!existsSync(envPath)) {
  console.error(".env.local not found. Copy from .env.example first.");
  process.exit(1);
}

let env = readFileSync(envPath, "utf8");
const line = `NEXT_PUBLIC_SUPABASE_ANON_KEY=${key}`;

if (/^NEXT_PUBLIC_SUPABASE_ANON_KEY=.*$/m.test(env)) {
  env = env.replace(/^NEXT_PUBLIC_SUPABASE_ANON_KEY=.*$/gm, line);
} else {
  env = env.replace(
    /(# Anon\/public key[^\n]*\n)/,
    `$1${line}\n`
  );
}

writeFileSync(envPath, env, "utf8");
console.log("Updated NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local");
console.log("Restart the dev server: npm run dev");
console.log("Then sign in: http://localhost:3000/auth/login?next=/admin");

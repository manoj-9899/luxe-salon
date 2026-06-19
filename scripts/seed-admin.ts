/**
 * Create the first admin user (Supabase Auth + profiles.role = admin).
 * Run: npm run db:seed-admin
 *
 * Requires in .env.local:
 *   NEXT_PUBLIC_SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY
 *   ADMIN_EMAIL
 *   ADMIN_INITIAL_PASSWORD
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "../src/lib/supabase/types";

const envPath = resolve(process.cwd(), ".env.local");
if (existsSync(envPath)) {
  const env = readFileSync(envPath, "utf8");
  for (const line of env.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_INITIAL_PASSWORD;

if (!url || !serviceKey) {
  console.error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

if (!email || !password) {
  console.error("Set ADMIN_EMAIL and ADMIN_INITIAL_PASSWORD in .env.local");
  process.exit(1);
}

const supabase = createClient<Database>(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const adminEmail = email;
const adminPassword = password;

async function main() {
  console.log(`Creating admin user for ${adminEmail}…`);

  const { data: created, error: createError } = await supabase.auth.admin.createUser({
    email: adminEmail,
    password: adminPassword,
    email_confirm: true,
    user_metadata: { full_name: "Salon Admin" },
  });

  let userId = created.user?.id;

  if (createError) {
    if (!createError.message.toLowerCase().includes("already")) {
      throw createError;
    }
    console.log("User already exists — looking up by email…");
    const { data: list, error: listError } = await supabase.auth.admin.listUsers();
    if (listError) throw listError;
    const existing = list.users.find((u) => u.email?.toLowerCase() === adminEmail.toLowerCase());
    if (!existing) throw new Error("User exists but could not be found");
    userId = existing.id;
  }

  if (!userId) throw new Error("No user id");

  const { error: profileError } = await supabase.from("profiles").upsert(
    {
      id: userId,
      role: "admin",
      email: adminEmail,
      full_name: "Salon Admin",
    },
    { onConflict: "id" }
  );

  if (profileError) {
    if (profileError.code === "42P01") {
      console.error("profiles table missing — run migration 005_profiles_and_auth.sql first");
      process.exit(1);
    }
    throw profileError;
  }

  console.log("Admin user ready. Sign in at /auth/login?next=/admin");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

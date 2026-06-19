/**
 * Remove duplicate gallery_images rows (same image_url + title + category).
 * Keeps the oldest row per key. Safe to re-run.
 */
import fs from "fs";
import { createClient } from "@supabase/supabase-js";

function loadEnv() {
  const path = ".env.local";
  if (!fs.existsSync(path)) return;
  for (const line of fs.readFileSync(path, "utf8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const i = t.indexOf("=");
    if (i < 0) continue;
    process.env[t.slice(0, i).trim()] = t.slice(i + 1).trim();
  }
}

function galleryKey(row) {
  return `${row.image_url}|${row.title}|${row.category}`;
}

loadEnv();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(url, key);

const { data: rows, error } = await supabase
  .from("gallery_images")
  .select("id, image_url, title, category, storage_path, created_at")
  .order("created_at", { ascending: true });

if (error) {
  console.error(error.message);
  process.exit(1);
}

const keepByKey = new Map();
const toDelete = [];

for (const row of rows ?? []) {
  const k = galleryKey(row);
  if (!keepByKey.has(k)) {
    keepByKey.set(k, row.id);
  } else {
    toDelete.push(row);
  }
}

console.log(`Gallery rows: ${rows?.length ?? 0}`);
console.log(`Unique entries: ${keepByKey.size}`);
console.log(`Duplicates to remove: ${toDelete.length}`);

if (toDelete.length === 0) {
  console.log("Nothing to do.");
  process.exit(0);
}

const bucket = process.env.SUPABASE_STORAGE_BUCKET ?? "media";

for (const row of toDelete) {
  const { error: delErr } = await supabase.from("gallery_images").delete().eq("id", row.id);
  if (delErr) {
    console.error(`Failed to delete ${row.id}:`, delErr.message);
    process.exit(1);
  }
  if (row.storage_path) {
    await supabase.storage.from(bucket).remove([row.storage_path]);
  }
  console.log(`Removed: ${row.title} (${row.image_url})`);
}

console.log(`Done. ${toDelete.length} duplicate(s) deleted.`);

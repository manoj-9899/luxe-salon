/**
 * Verifies every local image path in src/lib/images.ts exists under public/.
 * Run: npm run verify:images
 */
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = readFileSync(join(root, "src/lib/images.ts"), "utf8");

const paths = [
  ...new Set([...src.matchAll(/img\("([^"]+)"\)/g)].map((m) => m[1])),
];

console.log(`Checking ${paths.length} unique image paths from images.ts...\n`);

const failed = [];
const passed = [];

for (const name of paths) {
  const filePath = join(root, "public", "images", name);
  if (existsSync(filePath)) {
    passed.push(name);
    console.log(`  OK  ${name}`);
  } else {
    failed.push(name);
    console.log(`  FAIL  missing  ${name}`);
  }
}

if (failed.length) {
  console.log(`\n${failed.length} image(s) missing under public/images/`);
  process.exit(1);
}

console.log(`\nAll ${passed.length} images OK.`);

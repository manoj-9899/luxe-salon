/**
 * Seed service categories, services, gallery, staff, and business settings from static data.
 * Run: npm run db:seed
 *
 * Requires migrations 003 and 004 applied in Supabase.
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { categories, services } from "../src/data/services";
import { galleryImages } from "../src/data/gallery";
import { defaultBusinessSettings } from "../src/lib/content/settings-defaults";
import { images } from "../src/lib/images";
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
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  console.error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient<Database>(url, key);

const EXTRA_CATEGORIES = [
  {
    slug: "bridal" as const,
    name: "Bridal",
    description:
      "Complete bridal beauty services — from trials to wedding day artistry, tailored for South Indian and contemporary ceremonies.",
    short_description: "Wedding-day hair, makeup & prep",
    image_url: "/images/luxe-hero-bridal-landscape.png",
    gallery_category: "bridal" as const,
    sort_order: 2,
    is_active: true,
  },
  {
    slug: "nails" as const,
    name: "Nails",
    description:
      "Manicures, pedicures, and nail art executed with hygiene-first protocols and premium products.",
    short_description: "Manicure, pedicure & nail art",
    image_url: "/images/luxe-category-makeup-portrait.png",
    gallery_category: "nails" as const,
    sort_order: 5,
    is_active: true,
  },
];

function mapGalleryCategory(cat: string): Database["public"]["Enums"]["gallery_category"] {
  if (cat === "interior") return "transformations";
  return cat as Database["public"]["Enums"]["gallery_category"];
}

function mapCategoryGalleryCategory(
  slug: string
): Database["public"]["Enums"]["gallery_category"] | null {
  if (slug === "spa") return "transformations";
  if (slug === "skin") return null;
  if (slug === "hair" || slug === "bridal" || slug === "makeup" || slug === "nails") {
    return slug as Database["public"]["Enums"]["gallery_category"];
  }
  return null;
}

async function main() {
  console.log("Seeding service categories…");

  const categoryRows = [
    ...categories.map((c, i) => ({
      slug: c.slug as Database["public"]["Enums"]["service_category"],
      name: c.slug === "skin" ? "Skin Care" : c.name,
      description: c.description,
      short_description: c.shortDescription,
      image_url: c.image,
      gallery_category: mapCategoryGalleryCategory(c.slug),
      sort_order: i + 1,
      is_active: true,
    })),
    ...EXTRA_CATEGORIES,
  ];

  const { error: catErr } = await supabase.from("service_categories").upsert(categoryRows, {
    onConflict: "slug",
  });
  if (catErr) throw catErr;

  console.log("Seeding services…");
  const serviceRows = services.map((s, i) => ({
    category: s.category as Database["public"]["Enums"]["service_category"],
    slug: s.slug,
    name: s.name,
    short_description: s.shortDescription,
    description: s.description,
    price_inr: s.price,
    duration_minutes: s.duration,
    image_url: s.image,
    benefits: s.benefits,
    is_featured: ["haircut", "bridal-makeup", "facial", "head-spa"].includes(s.slug),
    status: "active" as const,
    sort_order: i + 1,
  }));

  const { error: svcErr } = await supabase.from("services").upsert(serviceRows, {
    onConflict: "category,slug",
  });
  if (svcErr) throw svcErr;

  console.log("Seeding gallery…");
  const galleryRows = galleryImages.map((img, i) => ({
    title: img.alt,
    description: null,
    category: mapGalleryCategory(img.category),
    image_url: img.src,
    storage_path: null,
    is_featured: i < 3,
    sort_order: i + 1,
    status: "active" as const,
  }));

  const { data: existingGallery } = await supabase
    .from("gallery_images")
    .select("image_url, title, category");

  const existingKeys = new Set(
    (existingGallery ?? []).map((r) => `${r.image_url}|${r.title}|${r.category}`)
  );

  const newGalleryRows = galleryRows.filter(
    (r) => !existingKeys.has(`${r.image_url}|${r.title}|${r.category}`)
  );

  if (newGalleryRows.length === 0) {
    console.log("Gallery already seeded, skipping duplicates.");
  } else {
    const { error: galErr } = await supabase.from("gallery_images").insert(newGalleryRows);
    if (galErr) throw galErr;
    console.log(`Inserted ${newGalleryRows.length} gallery image(s).`);
  }

  console.log("Seeding staff…");
  const staffRows = [
    {
      full_name: "Aditi Rao",
      slug: "aditi-rao",
      photo_url: images.founder,
      role: "salon_manager" as const,
      experience_years: 12,
      bio: "Founder and creative director — specialising in bridal and editorial makeup with over a decade in luxury beauty.",
      specializations: ["Bridal & Editorial Makeup", "Creative Direction"],
      instagram_url: null,
      is_featured: true,
      status: "active" as const,
      sort_order: 1,
    },
    {
      full_name: "Vikram Singh",
      slug: "vikram-singh",
      photo_url: images.team[0],
      role: "senior_stylist" as const,
      experience_years: 8,
      bio: "Colour and keratin specialist with advanced training from L'Oréal Professionnel.",
      specializations: ["Colour & Keratin Specialist"],
      instagram_url: null,
      is_featured: true,
      status: "active" as const,
      sort_order: 2,
    },
    {
      full_name: "Sneha Iyer",
      slug: "sneha-iyer",
      photo_url: images.team[1],
      role: "makeup_artist" as const,
      experience_years: 7,
      bio: "Lead skin therapist — advanced facials and results-driven skin care protocols.",
      specializations: ["Advanced Facials & Skin Care"],
      instagram_url: null,
      is_featured: true,
      status: "active" as const,
      sort_order: 3,
    },
    {
      full_name: "Riya Kapoor",
      slug: "riya-kapoor",
      photo_url: images.team[2],
      role: "bridal_specialist" as const,
      experience_years: 6,
      bio: "HD bridal and traditional looks — MAC Pro certified makeup artist.",
      specializations: ["HD Bridal & Traditional Looks"],
      instagram_url: null,
      is_featured: true,
      status: "active" as const,
      sort_order: 4,
    },
  ];

  const { error: staffErr } = await supabase.from("staff_members").upsert(staffRows, {
    onConflict: "slug",
  });
  if (staffErr) {
    if (staffErr.code === "42P01") {
      console.warn("staff_members table missing — run migration 004_staff_and_settings.sql");
    } else {
      throw staffErr;
    }
  }

  console.log("Seeding business settings…");
  const settingsDefaults = defaultBusinessSettings();
  const settingsRow = {
    id: "default",
    salon_name: settingsDefaults.salonName,
    tagline: settingsDefaults.tagline,
    phone: settingsDefaults.phone,
    email: settingsDefaults.email,
    address_street: settingsDefaults.addressStreet,
    address_city: settingsDefaults.addressCity,
    address_state: settingsDefaults.addressState,
    address_pin: settingsDefaults.addressPin,
    address_country: settingsDefaults.addressCountry,
    google_maps_url: settingsDefaults.googleMapsUrl,
    hours: settingsDefaults.hours,
    social_instagram: settingsDefaults.socialInstagram,
    social_facebook: settingsDefaults.socialFacebook,
    social_whatsapp: settingsDefaults.socialWhatsapp,
    social_youtube: settingsDefaults.socialYoutube,
    hero_title: settingsDefaults.heroTitle,
    hero_subtitle: settingsDefaults.heroSubtitle,
    hero_cta_text: settingsDefaults.heroCtaText,
    contact_email: settingsDefaults.contactEmail,
    booking_email: settingsDefaults.bookingEmail,
    whatsapp_number: settingsDefaults.whatsappNumber,
  };

  const { error: settingsErr } = await supabase
    .from("business_settings")
    .upsert(settingsRow, { onConflict: "id" });
  if (settingsErr) {
    if (settingsErr.code === "42P01") {
      console.warn("business_settings table missing — run migration 004_staff_and_settings.sql");
    } else {
      throw settingsErr;
    }
  }

  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

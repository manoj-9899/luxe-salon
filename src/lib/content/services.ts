import "server-only";
import { cache } from "react";
import {
  categories as staticCategories,
  services as staticServices,
  type ServiceCategory,
} from "@/data/services";
import {
  galleryImages as staticGallery,
  type GalleryCategory,
} from "@/data/gallery";
import {
  GALLERY_CATEGORY_LABELS,
  mapCategoryRow,
  mapGalleryRow,
  mapServiceRow,
} from "@/lib/content/mappers";
import type {
  GalleryCategoryOption,
  GalleryCategorySlug,
  PublicCategory,
  PublicGalleryImage,
  PublicService,
  ServiceCategorySlug,
} from "@/lib/content/types";
import { createAdminClient, isSupabaseConfigured } from "@/lib/supabase/admin";

const GALLERY_SLUGS: GalleryCategorySlug[] = [
  "hair",
  "bridal",
  "makeup",
  "nails",
  "transformations",
];

function mapStaticGalleryCategory(cat: GalleryCategory): GalleryCategorySlug {
  if (cat === "interior") return "transformations";
  return cat as GalleryCategorySlug;
}

function staticFallbackCategories(): PublicCategory[] {
  return staticCategories.map((c) => ({
    slug: c.slug as ServiceCategorySlug,
    name: c.slug === "skin" ? "Skin Care" : c.name,
    description: c.description,
    shortDescription: c.shortDescription,
    image: c.image,
    serviceCount: c.serviceCount,
    galleryCategory:
      c.slug === "spa" ? "transformations" : (c.slug as GalleryCategorySlug),
  }));
}

function staticFallbackServices(): PublicService[] {
  return staticServices.map((s) => ({
    id: `static-${s.category}-${s.slug}`,
    slug: s.slug,
    name: s.name,
    category: s.category as ServiceCategorySlug,
    description: s.description,
    shortDescription: s.shortDescription,
    duration: s.duration,
    durationLabel: s.durationLabel,
    price: s.price,
    benefits: s.benefits,
    image: s.image,
    isFeatured: false,
  }));
}

function staticFallbackGallery(): PublicGalleryImage[] {
  return staticGallery.map((img) => ({
    id: img.id,
    src: img.src,
    alt: img.alt,
    description: null,
    category: mapStaticGalleryCategory(img.category),
    isFeatured: false,
    sortOrder: Number(img.id),
  }));
}

async function fetchCategoriesFromDb(): Promise<PublicCategory[]> {
  const supabase = createAdminClient();
  const [catRes, svcRes] = await Promise.all([
    supabase
      .from("service_categories")
      .select("*")
      .eq("is_active", true)
      .order("sort_order"),
    supabase.from("services").select("category").eq("status", "active"),
  ]);

  if (catRes.error) throw catRes.error;
  if (svcRes.error) throw svcRes.error;

  const counts = new Map<string, number>();
  for (const row of svcRes.data ?? []) {
    counts.set(row.category, (counts.get(row.category) ?? 0) + 1);
  }

  return (catRes.data ?? [])
    .filter((c) => (counts.get(c.slug) ?? 0) > 0 || ["nails", "bridal"].includes(c.slug))
    .map((c) => mapCategoryRow(c, counts.get(c.slug) ?? 0));
}

async function fetchServicesFromDb(activeOnly = true): Promise<PublicService[]> {
  const supabase = createAdminClient();
  let query = supabase.from("services").select("*").order("sort_order");
  if (activeOnly) query = query.eq("status", "active");
  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []).map(mapServiceRow);
}

async function fetchGalleryFromDb(activeOnly = true): Promise<PublicGalleryImage[]> {
  const supabase = createAdminClient();
  let query = supabase
    .from("gallery_images")
    .select("*")
    .order("sort_order")
    .order("created_at", { ascending: false });
  if (activeOnly) query = query.eq("status", "active");
  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []).map(mapGalleryRow);
}

export const getActiveCategories = cache(async (): Promise<PublicCategory[]> => {
  if (!isSupabaseConfigured()) return staticFallbackCategories();
  try {
    const cats = await fetchCategoriesFromDb();
    return cats.length > 0 ? cats : staticFallbackCategories();
  } catch {
    return staticFallbackCategories();
  }
});

export const getActiveServices = cache(async (): Promise<PublicService[]> => {
  if (!isSupabaseConfigured()) return staticFallbackServices();
  try {
    const rows = await fetchServicesFromDb(true);
    return rows.length > 0 ? rows : staticFallbackServices();
  } catch {
    return staticFallbackServices();
  }
});

export const getFeaturedServices = cache(async (): Promise<PublicService[]> => {
  const all = await getActiveServices();
  const featured = all.filter((s) => s.isFeatured);
  return featured.length > 0 ? featured.slice(0, 4) : all.slice(0, 4);
});

export const getCategory = cache(
  async (slug: string): Promise<PublicCategory | undefined> => {
    const cats = await getActiveCategories();
    return cats.find((c) => c.slug === slug);
  }
);

export const getServicesByCategory = cache(
  async (category: ServiceCategorySlug): Promise<PublicService[]> => {
    const all = await getActiveServices();
    return all.filter((s) => s.category === category);
  }
);

export const getService = cache(
  async (category: string, slug: string): Promise<PublicService | undefined> => {
    const all = await getActiveServices();
    return all.find((s) => s.category === category && s.slug === slug);
  }
);

export const getServiceBySlug = cache(
  async (slug: string): Promise<PublicService | undefined> => {
    const all = await getActiveServices();
    return all.find((s) => s.slug === slug);
  }
);

export const getRelatedServices = cache(
  async (service: PublicService, limit = 3): Promise<PublicService[]> => {
    const all = await getActiveServices();
    return all
      .filter((s) => s.category === service.category && s.slug !== service.slug)
      .slice(0, limit);
  }
);

export const getAllServiceSlugs = cache(
  async (): Promise<{ category: string; slug: string }[]> => {
    const all = await getActiveServices();
    return all.map((s) => ({ category: s.category, slug: s.slug }));
  }
);

export function getGalleryCategories(): GalleryCategoryOption[] {
  return [
    { slug: "all", label: "All" },
    ...GALLERY_SLUGS.map((slug) => ({
      slug,
      label: GALLERY_CATEGORY_LABELS[slug],
    })),
  ];
}

export const getActiveGalleryImages = cache(async (): Promise<PublicGalleryImage[]> => {
  if (!isSupabaseConfigured()) return staticFallbackGallery();
  try {
    const rows = await fetchGalleryFromDb(true);
    return rows.length > 0 ? rows : staticFallbackGallery();
  } catch {
    return staticFallbackGallery();
  }
});

export const getGalleryByCategory = cache(
  async (category: GalleryCategorySlug | "all"): Promise<PublicGalleryImage[]> => {
    const all = await getActiveGalleryImages();
    if (category === "all") return all;
    return all.filter((i) => i.category === category);
  }
);

export const getFeaturedGalleryImages = cache(
  async (limit = 6): Promise<PublicGalleryImage[]> => {
    const all = await getActiveGalleryImages();
    const featured = all.filter((i) => i.isFeatured);
    const pool = featured.length > 0 ? featured : all;
    return pool.slice(0, limit);
  }
);

/** Resolve service for API validation — includes inactive check. */
export async function resolveActiveServiceBySlug(
  slug: string
): Promise<PublicService | null> {
  const fromStatic = () =>
    staticFallbackServices().find((x) => x.slug === slug) ?? null;

  if (!isSupabaseConfigured()) {
    return fromStatic();
  }

  try {
    const supabase = createAdminClient();
    const { count, error: countError } = await supabase
      .from("services")
      .select("id", { count: "exact", head: true })
      .eq("status", "active");

    if (countError) throw countError;

    // Match getActiveServices(): when CMS is empty, public pages use static data.
    if (!count) {
      return fromStatic();
    }

    const { data, error } = await supabase
      .from("services")
      .select("*")
      .eq("slug", slug)
      .eq("status", "active")
      .maybeSingle();

    if (error) throw error;
    if (!data) return null;
    return mapServiceRow(data);
  } catch {
    return fromStatic();
  }
}

// Re-export static category type for forms that filter by legacy category
export type { ServiceCategory };

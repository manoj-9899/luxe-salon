import type { Database } from "@/lib/supabase/types";
import type {
  GalleryCategorySlug,
  PublicCategory,
  PublicGalleryImage,
  PublicService,
  ServiceCategorySlug,
} from "@/lib/content/types";
import type { PublicStaffMember, StaffRoleSlug } from "@/lib/content/types-staff";
import { formatExperience } from "@/lib/content/types-staff";
import { formatDurationLabel } from "@/lib/content/types";

type ServiceRow = Database["public"]["Tables"]["services"]["Row"];
type CategoryRow = Database["public"]["Tables"]["service_categories"]["Row"];
type GalleryRow = Database["public"]["Tables"]["gallery_images"]["Row"];

export function mapServiceRow(row: ServiceRow): PublicService {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category as ServiceCategorySlug,
    description: row.description,
    shortDescription: row.short_description,
    duration: row.duration_minutes,
    durationLabel: formatDurationLabel(row.duration_minutes),
    price: row.price_inr,
    benefits: row.benefits ?? [],
    image: row.image_url,
    isFeatured: row.is_featured,
  };
}

export function mapCategoryRow(
  row: CategoryRow,
  serviceCount: number
): PublicCategory {
  return {
    slug: row.slug as ServiceCategorySlug,
    name: row.name,
    description: row.description,
    shortDescription: row.short_description,
    image: row.image_url,
    serviceCount,
    galleryCategory: (row.gallery_category as GalleryCategorySlug | null) ?? null,
  };
}

export function mapGalleryRow(row: GalleryRow): PublicGalleryImage {
  return {
    id: row.id,
    src: row.image_url,
    alt: row.title,
    description: row.description,
    category: row.category as GalleryCategorySlug,
    isFeatured: row.is_featured,
    sortOrder: row.sort_order,
  };
}

export const GALLERY_CATEGORY_LABELS: Record<GalleryCategorySlug, string> = {
  hair: "Hair",
  bridal: "Bridal",
  makeup: "Makeup",
  nails: "Nails",
  transformations: "Transformations",
};

export const SERVICE_CATEGORY_LABELS: Record<ServiceCategorySlug, string> = {
  hair: "Hair",
  bridal: "Bridal",
  makeup: "Makeup",
  nails: "Nails",
  skin: "Skin Care",
  spa: "Spa",
};

export const STAFF_ROLE_LABELS: Record<StaffRoleSlug, string> = {
  senior_stylist: "Senior Hair Stylist",
  hair_stylist: "Hair Stylist",
  makeup_artist: "Makeup Artist",
  bridal_specialist: "Bridal Makeup Artist",
  nail_technician: "Nail Technician",
  salon_manager: "Founder & Creative Director",
};

type StaffRow = Database["public"]["Tables"]["staff_members"]["Row"];

export function mapStaffRow(row: StaffRow): PublicStaffMember {
  const role = row.role as StaffRoleSlug;
  const specialty = row.specializations[0] ?? STAFF_ROLE_LABELS[role];
  return {
    id: row.id,
    slug: row.slug,
    name: row.full_name,
    role,
    roleLabel: STAFF_ROLE_LABELS[role],
    specialty,
    experienceYears: row.experience_years,
    experienceLabel: formatExperience(row.experience_years),
    bio: row.bio,
    specializations: row.specializations ?? [],
    image: row.photo_url,
    instagramUrl: row.instagram_url,
    isFeatured: row.is_featured,
  };
}

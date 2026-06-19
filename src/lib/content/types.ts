export type ContentStatus = "active" | "inactive";

export type ServiceCategorySlug =
  | "hair"
  | "bridal"
  | "makeup"
  | "nails"
  | "skin"
  | "spa";

export type GalleryCategorySlug =
  | "hair"
  | "bridal"
  | "makeup"
  | "nails"
  | "transformations";

/** Public-facing service shape (compatible with legacy Service interface). */
export interface PublicService {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategorySlug;
  description: string;
  shortDescription: string;
  duration: number;
  durationLabel: string;
  price: number;
  benefits: string[];
  image: string;
  isFeatured: boolean;
}

export interface PublicCategory {
  slug: ServiceCategorySlug;
  name: string;
  description: string;
  shortDescription: string;
  image: string;
  serviceCount: number;
  galleryCategory: GalleryCategorySlug | null;
}

export interface PublicGalleryImage {
  id: string;
  src: string;
  alt: string;
  description: string | null;
  category: GalleryCategorySlug;
  isFeatured: boolean;
  sortOrder: number;
}

export interface GalleryCategoryOption {
  slug: GalleryCategorySlug | "all";
  label: string;
}

export function formatDurationLabel(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rem = minutes % 60;
  if (rem === 0) return hours === 1 ? "1 hour" : `${hours} hours`;
  return `${hours} h ${rem} min`;
}

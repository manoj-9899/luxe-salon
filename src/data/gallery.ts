import { images } from "@/lib/images";

export type GalleryCategory = "hair" | "makeup" | "bridal" | "interior";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
}

export const galleryCategories: { slug: GalleryCategory | "all"; label: string }[] = [
  { slug: "all", label: "All" },
  { slug: "hair", label: "Hair" },
  { slug: "makeup", label: "Makeup" },
  { slug: "bridal", label: "Bridal" },
  { slug: "interior", label: "Interior" },
];

export const galleryImages: GalleryImage[] = [
  { id: "1", src: images.gallery.hair1, alt: "Balayage hair colour transformation", category: "hair" },
  { id: "2", src: images.gallery.hair2, alt: "Elegant updo styling", category: "hair" },
  { id: "3", src: images.categories.hair, alt: "Precision haircut and styling", category: "hair" },
  { id: "4", src: images.gallery.makeup1, alt: "Evening party makeup look", category: "makeup" },
  { id: "5", src: images.gallery.makeup2, alt: "Soft glam engagement makeup", category: "makeup" },
  { id: "6", src: images.categories.makeup, alt: "Natural glow makeup finish", category: "makeup" },
  { id: "7", src: images.gallery.bridal1, alt: "Traditional bridal makeup look", category: "bridal" },
  { id: "8", src: images.gallery.bridal2, alt: "Bridal hair and makeup transformation", category: "bridal" },
  { id: "9", src: images.heroBridal, alt: "Complete bridal ensemble", category: "bridal" },
  { id: "10", src: images.beforeAfter.after, alt: "Bridal glow after makeup", category: "bridal" },
  { id: "11", src: images.gallery.interior1, alt: "Luxe Studio reception area", category: "interior" },
  { id: "12", src: images.gallery.interior2, alt: "Styling stations at Luxe Studio", category: "interior" },
  { id: "13", src: images.salonInterior, alt: "Salon ambiance and lighting", category: "interior" },
  { id: "14", src: images.salonDetail, alt: "Premium product display", category: "interior" },
  { id: "15", src: images.gallery.hair1, alt: "Copper tone hair colour", category: "hair" },
  { id: "16", src: images.gallery.bridal1, alt: "South Indian bridal look", category: "bridal" },
];

export function getGalleryByCategory(category: GalleryCategory | "all"): GalleryImage[] {
  if (category === "all") return galleryImages;
  return galleryImages.filter((img) => img.category === category);
}

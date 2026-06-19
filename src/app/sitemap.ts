import type { MetadataRoute } from "next";
import { getAllServiceSlugs, getActiveCategories } from "@/lib/content/services";
import { getGalleryCategories } from "@/lib/content/gallery";
import { siteUrl } from "@/lib/seo";

export const revalidate = 60;

/** Local SEO priority: home & contact highest; bridal/booking next; services deep pages indexed */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/contact", priority: 0.95, changeFrequency: "monthly" as const },
    { path: "/book-appointment", priority: 0.95, changeFrequency: "monthly" as const },
    { path: "/bridal", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/reviews", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/gallery", priority: 0.75, changeFrequency: "weekly" as const },
    { path: "/legal/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/legal/terms-of-service", priority: 0.3, changeFrequency: "yearly" as const },
  ].map(({ path, priority, changeFrequency }) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  const categories = await getActiveCategories();
  const categoryPages: MetadataRoute.Sitemap = categories
    .filter((c) => c.serviceCount > 0)
    .map((cat) => ({
      url: `${siteUrl}/services/${cat.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    }));

  const serviceSlugs = await getAllServiceSlugs();
  const servicePages: MetadataRoute.Sitemap = serviceSlugs.map(({ category, slug }) => ({
    url: `${siteUrl}/services/${category}/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: slug.includes("bridal") ? 0.88 : 0.8,
  }));

  const galleryPages: MetadataRoute.Sitemap = getGalleryCategories()
    .filter((c) => c.slug !== "all")
    .map((cat) => ({
      url: `${siteUrl}/gallery/${cat.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: cat.slug === "bridal" ? 0.78 : 0.65,
    }));

  return [...staticPages, ...categoryPages, ...servicePages, ...galleryPages];
}

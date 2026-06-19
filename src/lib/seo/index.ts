export { siteUrl, absoluteUrl, localArea, businessId } from "@/lib/seo/constants";
export { buildPageMetadata, rootMetadata } from "@/lib/seo/metadata";
export type { PageMetadataOptions } from "@/lib/seo/metadata";
export {
  localBusinessJsonLd,
  websiteJsonLd,
  breadcrumbJsonLd,
  serviceJsonLd,
  faqJsonLd,
  combineSchemas,
} from "@/lib/seo/schemas";
export { buildOgImageUrl, createOgImageResponse, ogSize } from "@/lib/seo/og";
export type { OgImageParams } from "@/lib/seo/og";
export {
  localKeywords,
  serviceKeywords,
  categoryKeywords,
  galleryCategoryKeywords,
} from "@/lib/seo/keywords";

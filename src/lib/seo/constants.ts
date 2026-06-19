import { siteConfig } from "@/data/site";

/** Public site URL — set NEXT_PUBLIC_SITE_URL when you have a custom domain (e.g. on Vercel). */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? siteConfig.url
).replace(/\/$/, "");

export const localArea = {
  city: siteConfig.city,
  neighborhood: "Jubilee Hills",
  state: siteConfig.address.state,
  country: siteConfig.address.country,
} as const;

export const businessId = `${siteUrl}/#salon`;

export function absoluteUrl(path = ""): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${normalized === "/" ? "" : normalized}`;
}

import { createOgImageResponse } from "@/lib/seo/og";
import { siteConfig } from "@/data/site";
import { localArea } from "@/lib/seo/constants";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = siteConfig.name;

export default function OpenGraphImage() {
  return createOgImageResponse({
    title: siteConfig.shortName,
    subtitle: `${localArea.neighborhood}, ${localArea.city} · ${siteConfig.tagline}`,
    tag: "Salon & Spa",
  });
}

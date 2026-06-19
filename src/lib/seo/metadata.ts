import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { absoluteUrl, localArea, siteUrl } from "@/lib/seo/constants";
import { buildOgImageUrl, type OgImageParams } from "@/lib/seo/og";

export interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  og?: OgImageParams;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
  og,
}: PageMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = title.includes(siteConfig.shortName)
    ? title
    : `${title} | ${siteConfig.shortName}`;

  const ogParams: OgImageParams = og ?? {
    title,
    subtitle: `${localArea.neighborhood}, ${localArea.city}`,
  };
  const ogImagePath = buildOgImageUrl(ogParams);
  const ogImageUrl = absoluteUrl(ogImagePath);

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${title} — ${siteConfig.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImageUrl],
    },
    ...(noIndex
      ? { robots: { index: false, follow: false } }
      : {
          robots: {
            index: true,
            follow: true,
            googleBot: { index: true, follow: true },
          },
        }),
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} | Premium Salon in ${localArea.neighborhood}, ${localArea.city}`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: `${siteConfig.description} Located in ${localArea.neighborhood}, ${localArea.city}. Book hair, skin, makeup, spa & bridal services.`,
  keywords: [
    `salon in ${localArea.city}`,
    `luxury salon ${localArea.neighborhood}`,
    `bridal makeup ${localArea.city}`,
    siteConfig.shortName,
  ],
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    url: siteUrl,
    images: [
      {
        url: absoluteUrl("/opengraph-image"),
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [absoluteUrl("/opengraph-image")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

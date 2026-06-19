import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesOverviewSection } from "@/components/sections/services-overview";
import { GalleryPreviewSection } from "@/components/sections/gallery-preview";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { FooterCTABand } from "@/components/sections/cta-section";
import { buildPageMetadata, localArea, localKeywords } from "@/lib/seo";
import { getPublicSettings } from "@/lib/content/settings";
import { copy } from "@/data/copy";
import { siteConfig } from "@/data/site";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: copy.home.meta.titleSuffix,
  description: copy.home.meta.description,
  path: "/",
  keywords: [...localKeywords.home],
  og: {
    title: siteConfig.shortName,
    subtitle: `Premium Salon in ${localArea.neighborhood}, ${localArea.city}`,
    tag: "Book Now",
  },
});

export default async function HomePage() {
  const settings = await getPublicSettings();

  return (
    <>
      <HeroSection heroOverride={settings.hero} />
      <ServicesOverviewSection />
      <GalleryPreviewSection limit={4} />
      <TestimonialsSection />
      <FooterCTABand variant="home" />
    </>
  );
}

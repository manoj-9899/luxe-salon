import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { AboutSalonSection } from "@/components/sections/about-salon";
import { TeamSection, RecognitionSection } from "@/components/sections/about-sections";
import { GalleryPreviewSection } from "@/components/sections/gallery-preview";
import { FooterCTABand } from "@/components/sections/cta-section";
import { images } from "@/lib/images";
import { copy } from "@/data/copy";
import { buildPageMetadata, localKeywords } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: copy.about.meta.title,
  description: copy.about.meta.description,
  path: "/about",
  keywords: [...localKeywords.about],
  og: {
    title: "Our Story",
    subtitle: "Craftsmanship in Jubilee Hills since 2018",
    tag: "About",
  },
});

export default function AboutPage() {
  const { hero, environment } = copy.about;

  return (
    <>
      <PageHero
        compact
        overline={hero.overline}
        title={hero.title}
        description={hero.description}
        image={images.salonInterior}
        breadcrumbs={
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
        }
      />
      <AboutSalonSection full />
      <TeamSection />
      <RecognitionSection />
      <GalleryPreviewSection
        limit={4}
        overline={environment.overline}
        title={environment.title}
        lead={environment.lead}
        linkLabel={environment.link}
        href="/gallery/transformations"
      />
      <FooterCTABand variant="about" />
    </>
  );
}

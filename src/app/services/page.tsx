import { PageHero } from "@/components/layout/page-hero";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ServicesOverviewSection } from "@/components/sections/services-overview";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us";
import { BridalSpotlight } from "@/components/sections/bridal-highlight";
import { FooterCTABand } from "@/components/sections/cta-section";
import { copy } from "@/data/copy";
import { buildPageMetadata, localKeywords } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: copy.services.meta.title,
  description: copy.services.meta.description,
  path: "/services",
  keywords: [...localKeywords.services],
  og: {
    title: "Salon Services",
    subtitle: "Hair · Skin · Makeup · Spa · Hyderabad",
    tag: "Services",
  },
});

export default function ServicesPage() {
  const { hero } = copy.services;

  return (
    <>
      <PageHero
        overline={hero.overline}
        title={hero.title}
        description={hero.description}
        breadcrumbs={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services" },
            ]}
          />
        }
      />
      <ServicesOverviewSection hub />
      <WhyChooseUsSection />
      <BridalSpotlight />
      <FooterCTABand variant="services" />
    </>
  );
}

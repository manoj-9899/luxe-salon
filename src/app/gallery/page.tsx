import { PageHero } from "@/components/layout/page-hero";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { GalleryPageContent } from "@/components/sections/gallery-page";
import { FooterCTABand } from "@/components/sections/cta-section";
import { PageContainer, Section } from "@/components/layout/section";
import { getGalleryByCategory, getGalleryCategories } from "@/lib/content/gallery";
import { buildPageMetadata, localArea, localKeywords } from "@/lib/seo";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: `Salon Gallery — Hair, Makeup & Bridal in ${localArea.city}`,
  description: `Browse hair transformations, makeup looks, bridal portfolios & salon interiors at Luxe Studio, ${localArea.neighborhood}, ${localArea.city}.`,
  path: "/gallery",
  keywords: [...localKeywords.gallery],
  og: {
    title: "Our Gallery",
    subtitle: `Portfolio · ${localArea.city}`,
    tag: "Gallery",
  },
});

export default async function GalleryPage() {
  const [images, categories] = await Promise.all([
    getGalleryByCategory("all"),
    Promise.resolve(getGalleryCategories()),
  ]);

  return (
    <>
      <PageHero
        overline="Our Gallery"
        title="Our Gallery"
        description="A showcase of artistry, transformation, and the Luxe Studio experience."
        breadcrumbs={
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Gallery" }]} />
        }
      />
      <Section theme="light">
        <PageContainer>
          <GalleryPageContent
            images={images}
            categories={categories}
            activeCategory="all"
          />
        </PageContainer>
      </Section>
      <FooterCTABand />
    </>
  );
}

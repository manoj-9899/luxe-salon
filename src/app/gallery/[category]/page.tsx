import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { GalleryPageContent } from "@/components/sections/gallery-page";
import { FooterCTABand } from "@/components/sections/cta-section";
import { PageContainer, Section } from "@/components/layout/section";
import {
  getGalleryByCategory,
  getGalleryCategories,
} from "@/lib/content/gallery";
import type { GalleryCategorySlug } from "@/lib/content/types";
import { buildPageMetadata, galleryCategoryKeywords, localArea } from "@/lib/seo";

export const revalidate = 60;

const VALID_SLUGS: GalleryCategorySlug[] = [
  "hair",
  "bridal",
  "makeup",
  "nails",
  "transformations",
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const categories = getGalleryCategories();
  const cat = categories.find((c) => c.slug === category);
  if (!cat || cat.slug === "all") return { title: "Gallery" };
  return buildPageMetadata({
    title: `${cat.label} Gallery — Luxe Studio ${localArea.city}`,
    description: `View our ${cat.label.toLowerCase()} portfolio — real transformations from Luxe Studio Salon in ${localArea.neighborhood}, ${localArea.city}.`,
    path: `/gallery/${category}`,
    keywords: galleryCategoryKeywords(cat.label),
    og: {
      title: `${cat.label} Gallery`,
      subtitle: localArea.city,
      tag: "Portfolio",
    },
  });
}

export default async function GalleryCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!VALID_SLUGS.includes(category as GalleryCategorySlug)) notFound();

  const catSlug = category as GalleryCategorySlug;
  const [images, categories] = await Promise.all([
    getGalleryByCategory(catSlug),
    Promise.resolve(getGalleryCategories()),
  ]);

  const cat = categories.find((c) => c.slug === catSlug);
  if (!cat) notFound();

  return (
    <>
      <PageHero
        overline="Gallery"
        title={`${cat.label} Gallery`}
        description={`Curated ${cat.label.toLowerCase()} work from Luxe Studio.`}
        breadcrumbs={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Gallery", href: "/gallery" },
              { label: cat.label },
            ]}
          />
        }
      />
      <Section theme="light">
        <PageContainer>
          <GalleryPageContent
            images={images}
            categories={categories}
            activeCategory={catSlug}
          />
        </PageContainer>
      </Section>
      <FooterCTABand />
    </>
  );
}

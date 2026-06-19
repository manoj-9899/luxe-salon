import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getActiveCategories,
  getCategory,
  getServicesByCategory,
} from "@/lib/content/services";
import type { GalleryCategorySlug, ServiceCategorySlug } from "@/lib/content/types";
import { PageHero } from "@/components/layout/page-hero";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ServiceCard } from "@/components/business/service-card";
import { GalleryPreviewSection } from "@/components/sections/gallery-preview";
import { BridalSpotlight } from "@/components/sections/bridal-highlight";
import { FooterCTABand } from "@/components/sections/cta-section";
import { PageContainer, Section } from "@/components/layout/section";
import { FadeIn } from "@/components/motion/fade-in";
import { buildPageMetadata, categoryKeywords, localArea } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = await getCategory(category);
  if (!cat) return { title: "Services" };
  return buildPageMetadata({
    title: `${cat.name} Services in ${localArea.city}`,
    description: `${cat.description} Book ${cat.name.toLowerCase()} services at our ${localArea.neighborhood} salon.`,
    path: `/services/${cat.slug}`,
    keywords: categoryKeywords(cat.name),
    og: {
      title: `${cat.name} Services`,
      subtitle: `${localArea.neighborhood}, ${localArea.city}`,
      tag: cat.name,
    },
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();

  const services = await getServicesByCategory(slug as ServiceCategorySlug);
  const allCategories = await getActiveCategories();
  const siblings = allCategories.filter((c) => c.slug !== slug && c.serviceCount > 0);

  const galleryCat: GalleryCategorySlug =
    category.galleryCategory ??
    (slug === "spa" ? "transformations" : (slug as GalleryCategorySlug));

  return (
    <>
      <PageHero
        overline={`${category.name} Services`}
        title={category.name}
        description={category.description}
        breadcrumbs={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: category.name },
            ]}
          />
        }
      />
      {slug === "makeup" && <BridalSpotlight />}
      <Section theme="light">
        <PageContainer>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <FadeIn key={service.id} delay={i * 0.05}>
                <ServiceCard service={service} />
              </FadeIn>
            ))}
          </div>
        </PageContainer>
      </Section>
      <GalleryPreviewSection category={galleryCat} limit={4} />
      <Section theme="light">
        <PageContainer>
          <p className="text-sm text-warm-muted mb-4">Explore other services</p>
          <div className="flex flex-wrap gap-4">
            {siblings.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="text-gold-text hover:underline"
              >
                {s.name} →
              </Link>
            ))}
          </div>
        </PageContainer>
      </Section>
      <FooterCTABand />
    </>
  );
}

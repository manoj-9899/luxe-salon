import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCategory,
  getRelatedServices,
  getService,
} from "@/lib/content/services";
import type { GalleryCategorySlug } from "@/lib/content/types";
import { testimonials } from "@/data/testimonials";
import { PageHero } from "@/components/layout/page-hero";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ServiceCard } from "@/components/business/service-card";
import { TestimonialCard } from "@/components/business/testimonial-card";
import { GalleryPreviewSection } from "@/components/sections/gallery-preview";
import { BridalSpotlight } from "@/components/sections/bridal-highlight";
import { FooterCTABand } from "@/components/sections/cta-section";
import { StickyServiceBar } from "@/components/business/sticky-service-bar";
import { ServiceInquiryForm } from "@/components/forms/service-inquiry-form";
import { PageContainer, Section, SectionIntro } from "@/components/layout/section";
import { DurationTag, Price } from "@/components/ui/price";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import { Check } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { buildPageMetadata, localArea, serviceJsonLd, serviceKeywords } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const service = await getService(category, slug);
  if (!service) return { title: "Service" };
  const categoryLabel = category.charAt(0).toUpperCase() + category.slice(1);
  return buildPageMetadata({
    title: `${service.name} in ${localArea.city}`,
    description: `${service.shortDescription} From ₹${service.price.toLocaleString("en-IN")}. Book ${service.name} at Luxe Studio, ${localArea.neighborhood}.`,
    path: `/services/${category}/${slug}`,
    keywords: serviceKeywords(service.name, categoryLabel),
    og: {
      title: service.name,
      subtitle: `From ₹${service.price.toLocaleString("en-IN")} · ${localArea.city}`,
      tag: categoryLabel,
    },
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const service = await getService(category, slug);
  if (!service) notFound();

  const related = await getRelatedServices(service);
  const categoryInfo = await getCategory(category);
  const categoryLabel = categoryInfo?.name ?? category.charAt(0).toUpperCase() + category.slice(1);
  const testimonial = testimonials[0];
  const galleryCat: GalleryCategorySlug =
    categoryInfo?.galleryCategory ??
    (category === "spa" ? "transformations" : (category as GalleryCategorySlug));

  return (
    <>
      <JsonLd data={serviceJsonLd(service, categoryLabel)} />
      <PageHero
        overline={categoryLabel}
        title={service.name}
        description={service.shortDescription}
        breadcrumbs={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: categoryLabel, href: `/services/${category}` },
              { label: service.name },
            ]}
          />
        }
        dark={false}
      />
      <Section theme="light">
        <PageContainer>
          <div className="grid md:grid-cols-2 gap-10 md:gap-16">
            <FadeIn>
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 100vw, 50vw"
                  priority
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-warm-700 leading-relaxed mb-6">{service.description}</p>
              <div className="flex gap-6 mb-6">
                <DurationTag duration={service.durationLabel} />
                <Price amount={service.price} />
              </div>
              <h3 className="font-display text-lg mb-3">Benefits</h3>
              <ul className="space-y-2 mb-8">
                {service.benefits.map((b) => (
                  <li key={b} className="flex gap-2 text-sm text-warm-700">
                    <Check className="h-4 w-4 text-gold-text shrink-0 mt-0.5" />
                    {b}
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className="hidden md:inline-flex">
                <Link href={`/book-appointment?service=${service.slug}`}>
                  Book This Service
                </Link>
              </Button>
            </FadeIn>
          </div>
        </PageContainer>
      </Section>
      <Section theme="elevated" id="inquiry">
        <PageContainer>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <SectionIntro
              overline="Have a question?"
              title={`Inquire about ${service.name}`}
              lead="Not ready to book? Send us your questions and our team will respond with personalised guidance."
              className="mb-0"
            />
            <div className="luxury-card rounded-sm p-8 md:p-10">
              <ServiceInquiryForm service={service} />
            </div>
          </div>
        </PageContainer>
      </Section>
      <GalleryPreviewSection category={galleryCat} limit={4} />
      <Section theme="dark">
        <PageContainer>
          <TestimonialCard testimonial={testimonial} dark />
          <Link href="/reviews" className="inline-block mt-6 text-sm text-gold-text hover:underline">
            Read all reviews →
          </Link>
        </PageContainer>
      </Section>
      {slug === "bridal-makeup" && <BridalSpotlight />}
      {related.length > 0 && (
        <Section theme="light">
          <PageContainer>
            <h2 className="font-display text-2xl mb-6">Related services</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          </PageContainer>
        </Section>
      )}
      <FooterCTABand />
      <StickyServiceBar name={service.name} price={service.price} slug={service.slug} />
    </>
  );
}

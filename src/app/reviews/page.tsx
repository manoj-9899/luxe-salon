import Link from "next/link";
import { siteConfig } from "@/data/site";
import { googleReviews, testimonials } from "@/data/testimonials";
import { getActiveServices } from "@/lib/content/services";
import { PageHero } from "@/components/layout/page-hero";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { GoogleReviewCard, TestimonialCard } from "@/components/business/testimonial-card";
import { BridalSpotlight } from "@/components/sections/bridal-highlight";
import { FooterCTABand } from "@/components/sections/cta-section";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import { PageContainer, Section, SectionHeading } from "@/components/layout/section";
import { FadeIn } from "@/components/motion/fade-in";
import { buildPageMetadata, localArea, localKeywords } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: `Salon Reviews in ${localArea.city} — ${siteConfig.rating.score}★ Rated`,
  description: `Read ${siteConfig.rating.count}+ client reviews for Luxe Studio Salon in ${localArea.neighborhood}, ${localArea.city}. Trusted for bridal makeup, hair & spa.`,
  path: "/reviews",
  keywords: [...localKeywords.reviews],
  og: {
    title: "Client Reviews",
    subtitle: `${siteConfig.rating.score}★ · ${localArea.city}`,
    tag: "Reviews",
  },
});

const topServices = ["bridal-makeup", "keratin-treatment", "hair-spa"];

export default async function ReviewsPage() {
  const services = await getActiveServices();
  return (
    <>
      <PageHero
        overline="Reviews"
        title="What our clients say"
        description={`${siteConfig.rating.score} stars from ${siteConfig.rating.count}+ happy clients in ${localArea.city}.`}
        breadcrumbs={
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Reviews" }]} />
        }
      />
      <Section theme="light">
        <PageContainer>
          <FadeIn className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-12 p-8 rounded-sm luxury-card">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-warm-muted mb-2">
                Google Rating
              </p>
              <div className="flex items-center gap-3">
                <span className="font-display text-4xl">{siteConfig.rating.score}</span>
                <StarRating rating={siteConfig.rating.score} />
              </div>
              <p className="text-sm text-warm-700 mt-2">
                Based on {siteConfig.rating.count}+ reviews
              </p>
            </div>
            <Button asChild>
              <a
                href={siteConfig.social.google}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on Google
              </a>
            </Button>
          </FadeIn>
          <SectionHeading className="mb-8">Featured testimonials</SectionHeading>
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {testimonials.slice(0, 4).map((t) => (
              <FadeIn key={t.id}>
                <TestimonialCard testimonial={t} />
              </FadeIn>
            ))}
          </div>
          <SectionHeading className="mb-8">Google reviews</SectionHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {googleReviews.map((r) => (
              <FadeIn key={r.name}>
                <GoogleReviewCard {...r} />
              </FadeIn>
            ))}
          </div>
          <SectionHeading className="mb-6">Top-rated services</SectionHeading>
          <div className="flex flex-wrap gap-4">
            {topServices.map((slug) => {
              const svc = services.find((s) => s.slug === slug);
              if (!svc) return null;
              return (
                <Link
                  key={slug}
                  href={`/services/${svc.category}/${svc.slug}`}
                  className="text-sm text-gold-text hover:underline"
                >
                  {svc.name} →
                </Link>
              );
            })}
          </div>
        </PageContainer>
      </Section>
      <BridalSpotlight />
      <FooterCTABand />
    </>
  );
}

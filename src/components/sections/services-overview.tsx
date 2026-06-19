import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { FeaturedServicesRow } from "@/components/business/featured-services-row";
import { ServiceCategoryCard } from "@/components/business/service-card";
import { getActiveCategories, getFeaturedServices } from "@/lib/content/services";
import { copy } from "@/data/copy";
import {
  PageContainer,
  Section,
  SectionIntro,
} from "@/components/layout/section";

export async function ServicesOverviewSection({ hub }: { hub?: boolean }) {
  const content = hub ? copy.services.overview : copy.home.services;
  const [categories, featured] = await Promise.all([
    getActiveCategories(),
    hub ? Promise.resolve([]) : getFeaturedServices(),
  ]);
  const displayCategories = categories.filter((c) => c.serviceCount > 0);

  return (
    <Section theme="light" id="services">
      <PageContainer>
        <FadeIn>
          <SectionIntro
            overline={content.overline}
            title={content.title}
            lead={content.lead}
          />
        </FadeIn>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {displayCategories.map((cat, i) => (
            <FadeIn key={cat.slug} delay={i * 0.08}>
              <ServiceCategoryCard
                slug={cat.slug}
                name={cat.name}
                description={hub ? cat.description : cat.shortDescription}
                image={cat.image}
                serviceCount={cat.serviceCount}
              />
            </FadeIn>
          ))}
        </div>
        {!hub && featured.length > 0 && (
          <FeaturedServicesRow services={featured} />
        )}
        {!hub && (
          <div className="mt-8 md:mt-14 text-center">
            <Link href="/services" className="link-luxury">
              {copy.home.services.link}
            </Link>
          </div>
        )}
      </PageContainer>
    </Section>
  );
}

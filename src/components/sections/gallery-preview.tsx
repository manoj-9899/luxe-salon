import { FadeIn } from "@/components/motion/fade-in";
import { GalleryStrip } from "@/components/business/gallery-grid";
import { getFeaturedGalleryImages, getGalleryByCategory } from "@/lib/content/gallery";
import type { GalleryCategorySlug } from "@/lib/content/types";
import { copy } from "@/data/copy";
import Link from "next/link";
import {
  PageContainer,
  Section,
  SectionIntro,
} from "@/components/layout/section";

export async function GalleryPreviewSection({
  category,
  limit = 6,
  overline,
  title,
  lead,
  linkLabel,
  href: hrefOverride,
}: {
  category?: GalleryCategorySlug;
  limit?: number;
  overline?: string;
  title?: string;
  lead?: string;
  linkLabel?: string;
  href?: string;
}) {
  const images = category
    ? await getGalleryByCategory(category)
    : await getFeaturedGalleryImages(limit);

  const display = images.slice(0, limit).map((img) => ({
    src: img.src,
    alt: img.alt,
  }));

  const content = copy.home.gallery;
  const href = hrefOverride ?? (category ? `/gallery/${category}` : "/gallery");

  return (
    <Section theme="elevated" id="gallery">
      <PageContainer>
        <FadeIn>
          <SectionIntro
            overline={overline ?? content.overline}
            title={title ?? content.title}
            lead={lead ?? content.lead}
          />
        </FadeIn>
        <FadeIn delay={0.12}>
          <GalleryStrip images={display} href={href} />
        </FadeIn>
        <div className="mt-8 md:mt-14 text-center">
          <Link href={href} className="link-luxury">
            {linkLabel ?? content.link}
          </Link>
        </div>
      </PageContainer>
    </Section>
  );
}

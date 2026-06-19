import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/hero-section";
import {
  BridalPackagesSection,
  BridalPortfolioSection,
  BridalInquirySection,
} from "@/components/sections/bridal-sections";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { JsonLd } from "@/components/seo/json-ld";
import { bridalFaqs } from "@/data/bridal";
import { copy } from "@/data/copy";
import { buildPageMetadata, faqJsonLd, localKeywords } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: copy.bridal.meta.title,
  description: copy.bridal.meta.description,
  path: "/bridal",
  keywords: [...localKeywords.bridal],
  og: {
    title: "Bridal Studio",
    subtitle: "Wedding makeup in Jubilee Hills, Hyderabad",
    tag: "Bridal",
  },
});

export default function BridalPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(bridalFaqs)} />
      <HeroSection variant="bridal" />
      <BridalPackagesSection />
      <BridalPortfolioSection />
      <TestimonialsSection limit={2} variant="bridal" compact />
      <BridalInquirySection />
    </>
  );
}

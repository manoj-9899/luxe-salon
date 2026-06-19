import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ContactInfoSection, MapSection } from "@/components/sections/contact-sections";
import {
  ContactEssentialsBar,
  ContactFormFooter,
} from "@/components/business/contact-secondary-actions";
import { ContactForm } from "@/components/forms/contact-form";
import { PageContainer, Section, Overline, SectionHeading, SectionLead } from "@/components/layout/section";
import { JsonLd } from "@/components/seo/json-ld";
import { copy } from "@/data/copy";
import { buildPageMetadata, localBusinessJsonLd, localKeywords } from "@/lib/seo";
import { getPublicSettings } from "@/lib/content/settings";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: copy.contact.meta.title,
  description: copy.contact.meta.description,
  path: "/contact",
  keywords: [...localKeywords.contact],
  og: {
    title: "Contact Us",
    subtitle: "Jubilee Hills, Road No. 36",
    tag: "Contact",
  },
});

export default async function ContactPage() {
  const settings = await getPublicSettings();
  const { hero, form } = copy.contact;
  const whatsappHref =
    settings.social.whatsapp ??
    `https://wa.me/${settings.contact.whatsappNumber}`;

  return (
    <>
      <JsonLd data={localBusinessJsonLd(settings)} />
      <PageHero
        compact
        overline={hero.overline}
        title={hero.title}
        description={hero.description}
        breadcrumbs={
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
        }
      />
      <Section theme="light">
        <PageContainer>
          <ContactEssentialsBar
            phone={settings.phone}
            phoneDisplay={settings.phoneDisplay}
            address={settings.address.full}
            hoursDisplay={settings.hoursDisplay}
          />

          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
            <div className="lg:col-span-2 order-2 lg:order-1">
              <ContactInfoSection />
            </div>
            <div
              id="contact-form"
              className="lg:col-span-3 order-1 lg:order-2 relative border border-gold/25 bg-white p-5 sm:p-8 md:p-10 rounded-sm shadow-[0_8px_40px_rgba(0,0,0,0.06)] scroll-mt-24"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
              <Overline>{form.overline}</Overline>
              <SectionHeading className="text-2xl md:text-3xl mb-3">{form.title}</SectionHeading>
              <SectionLead className="mb-8">{form.lead}</SectionLead>
              <ContactForm successMessage={form.success} />
              <ContactFormFooter whatsappHref={whatsappHref} />
            </div>
          </div>
        </PageContainer>
      </Section>
      <MapSection />
    </>
  );
}

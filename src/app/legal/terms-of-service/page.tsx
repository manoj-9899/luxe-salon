import { PageHero } from "@/components/layout/page-hero";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageContainer, Section } from "@/components/layout/section";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata = buildPageMetadata({
  title: "Terms of Service",
  description: `Terms of service for ${siteConfig.name}. Booking policies, cancellations, and salon service terms.`,
  path: "/legal/terms-of-service",
  og: { title: "Terms of Service", tag: "Legal" },
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        overline="Legal"
        title="Terms of Service"
        breadcrumbs={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Terms of Service" },
            ]}
          />
        }
        dark={false}
      />
      <Section theme="light">
        <PageContainer narrow>
          <div className="prose prose-warm max-w-none space-y-4 text-warm-700 leading-relaxed">
            <p>Last updated: June 2026</p>
            <p>
              By using the Luxe Studio Salon & Spa website and services, you agree to these
              terms. Please read them carefully.
            </p>
            <h2 className="font-display text-xl text-warm-900">Appointments</h2>
            <p>
              Appointment requests submitted online are subject to confirmation by our team.
              We will contact you via phone or WhatsApp to confirm availability. A confirmed
              appointment constitutes a binding reservation.
            </p>
            <h2 className="font-display text-xl text-warm-900">Cancellation</h2>
            <p>
              Please provide at least 24 hours notice for cancellations or rescheduling.
              Late cancellations may be subject to a fee at our discretion.
            </p>
            <h2 className="font-display text-xl text-warm-900">Pricing</h2>
            <p>
              Prices displayed on our website are starting prices and may vary based on hair
              length, complexity, and product usage. Final pricing will be confirmed during
              your consultation.
            </p>
            <h2 className="font-display text-xl text-warm-900">Contact</h2>
            <p>
              Questions about these terms? Contact {siteConfig.email}.
            </p>
          </div>
        </PageContainer>
      </Section>
    </>
  );
}

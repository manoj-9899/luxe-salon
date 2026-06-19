import { PageHero } from "@/components/layout/page-hero";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageContainer, Section } from "@/components/layout/section";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.name}. How we collect, use, and protect your personal information.`,
  path: "/legal/privacy-policy",
  og: { title: "Privacy Policy", tag: "Legal" },
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        overline="Legal"
        title="Privacy Policy"
        breadcrumbs={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Privacy Policy" },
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
              Luxe Studio Salon & Spa (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) respects your
              privacy. This policy explains how we collect, use, and protect your personal
              information when you use our website or visit our salon.
            </p>
            <h2 className="font-display text-xl text-warm-900">Information we collect</h2>
            <p>
              When you book an appointment, submit a bridal inquiry, or contact us, we may
              collect your name, phone number, email address, service preferences, and any
              message you provide.
            </p>
            <h2 className="font-display text-xl text-warm-900">How we use your information</h2>
            <p>
              We use your information to confirm appointments, respond to inquiries, provide
              services, and improve your experience. We do not sell your personal data to third
              parties.
            </p>
            <h2 className="font-display text-xl text-warm-900">Contact</h2>
            <p>
              For privacy-related questions, contact us at {siteConfig.email} or call{" "}
              {siteConfig.phoneDisplay}.
            </p>
          </div>
        </PageContainer>
      </Section>
    </>
  );
}

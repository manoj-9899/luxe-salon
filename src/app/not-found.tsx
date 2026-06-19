import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageContainer, Section } from "@/components/layout/section";

export default function NotFound() {
  return (
    <Section theme="light" className="min-h-[70vh] flex items-center pt-32">
      <PageContainer narrow className="text-center">
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold-text mb-4">404</p>
        <h1 className="font-display text-4xl md:text-5xl mb-4 tracking-[-0.02em]">
          Page not found
        </h1>
        <p className="text-warm-700 mb-10 max-w-md mx-auto leading-relaxed">
          The page you&apos;re looking for may have moved. Explore our services
          or book an appointment below.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="/book-appointment">Book Appointment</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/services">View Services</Link>
          </Button>
        </div>
      </PageContainer>
    </Section>
  );
}

"use client";

import { FadeIn } from "@/components/motion/fade-in";
import { ServiceCard } from "@/components/business/service-card";
import type { PublicService } from "@/lib/content/types";

export function FeaturedServicesRow({ services }: { services: PublicService[] }) {
  if (services.length === 0) return null;

  return (
    <div className="mt-10 md:mt-14">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-text mb-4 md:mb-6">
        Signature treatments
      </p>

      <div className="md:hidden flex gap-3 overflow-x-auto snap-x snap-mandatory luxury-scroll -mx-4 px-4 pb-2">
        {services.map((service) => (
          <div key={service.id} className="shrink-0 w-[min(85vw,320px)] snap-center">
            <ServiceCard service={service} />
          </div>
        ))}
      </div>

      <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {services.map((service, i) => (
          <FadeIn key={service.id} delay={i * 0.06}>
            <ServiceCard service={service} />
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

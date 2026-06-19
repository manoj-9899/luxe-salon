"use client";

import { useState } from "react";
import type { Testimonial } from "@/data/testimonials";
import { TestimonialCard } from "@/components/business/testimonial-card";
import { cn } from "@/lib/utils";

export function TestimonialsCarousel({
  items,
  dark,
  compact,
}: {
  items: Testimonial[];
  dark?: boolean;
  compact?: boolean;
}) {
  const [active, setActive] = useState(0);

  return (
    <>
      <div className="md:hidden">
        <div
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory luxury-scroll -mx-4 px-4 pb-2"
          onScroll={(e) => {
            const el = e.currentTarget;
            const index = Math.round(el.scrollLeft / (el.offsetWidth * 0.88));
            setActive(Math.min(index, items.length - 1));
          }}
        >
          {items.map((t, i) => (
            <div key={t.id} className="shrink-0 w-[min(88vw,360px)] snap-center">
              <TestimonialCard
                testimonial={t}
                dark={dark}
                featured={!compact && i === 0}
                compact={compact}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-2 mt-5" aria-hidden>
          {items.map((t, i) => (
            <span
              key={t.id}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === active
                  ? "w-6 bg-gold"
                  : cn("w-1.5", dark ? "bg-white/25" : "bg-warm-300/60")
              )}
            />
          ))}
        </div>
      </div>

      <div className="hidden md:grid grid-cols-12 gap-8">
        {items.map((t, i) => (
          <div key={t.id} className={compact ? "col-span-6" : "col-span-6 lg:col-span-4"}>
            <TestimonialCard
              testimonial={t}
              dark={dark}
              featured={!compact && i === 0}
              compact={compact}
            />
          </div>
        ))}
      </div>
    </>
  );
}

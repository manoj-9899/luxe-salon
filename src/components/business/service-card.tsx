"use client";

import Image from "next/image";
import Link from "next/link";
import type { PublicService } from "@/lib/content/types";
import { Button } from "@/components/ui/button";
import { DurationTag, Price } from "@/components/ui/price";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  selected,
  onSelect,
  compact,
}: {
  service: PublicService;
  selected?: boolean;
  onSelect?: () => void;
  compact?: boolean;
}) {
  const inner = (
    <div
      className={cn(
        "group luxury-card rounded-sm p-4 sm:p-6 md:p-8 h-full flex flex-col relative overflow-hidden",
        selected && "border-gold ring-1 ring-gold/30"
      )}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-text mb-3">
        {service.category}
      </p>
      <h3 className="font-display text-base sm:text-xl md:text-2xl mb-2 md:mb-3 tracking-[-0.01em]">
        {service.name}
      </h3>
      <p className="text-xs sm:text-sm text-warm-700 mb-4 md:mb-6 flex-1 line-clamp-2 leading-relaxed">
        {service.shortDescription}
      </p>
      <div className="flex items-end justify-between gap-4 pt-5 border-t border-warm-300/30">
        <DurationTag duration={service.durationLabel} />
        <Price amount={service.price} />
      </div>
      {!compact && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4 md:mt-6">
          <Link
            href={`/services/${service.category}/${service.slug}`}
            className="link-luxury text-[10px]"
            onClick={(e) => e.stopPropagation()}
          >
            Details
          </Link>
          <Button asChild size="sm" className="w-full sm:w-auto sm:ml-auto">
            <Link
              href={`/book-appointment?service=${service.slug}`}
              onClick={(e) => e.stopPropagation()}
            >
              Book
            </Link>
          </Button>
        </div>
      )}
    </div>
  );

  if (onSelect) {
    return (
      <button type="button" onClick={onSelect} className="text-left w-full">
        {inner}
      </button>
    );
  }

  return inner;
}

export function ServiceCategoryCard({
  slug,
  name,
  description,
  image,
  serviceCount,
}: {
  slug: string;
  name: string;
  description: string;
  image: string;
  serviceCount: number;
}) {
  return (
    <Link
      href={`/services/${slug}`}
      className="group block relative aspect-[4/5] sm:aspect-[3/4] overflow-hidden rounded-sm"
    >
      <Image
        src={image}
        alt={name}
        fill
        className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        sizes="(max-width:640px) 50vw, 25vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10 transition-opacity duration-500 group-hover:from-black/95" />
      <div className="absolute inset-0 border border-white/0 group-hover:border-gold/30 transition-colors duration-500 rounded-sm" />
      <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-6 md:p-8">
        <span className="gold-rule mb-2 sm:mb-4 opacity-80" />
        <h3 className="font-display text-base sm:text-2xl md:text-[1.75rem] text-ivory mb-1 sm:mb-2 tracking-[-0.02em] group-hover:text-champagne transition-colors duration-300">
          {name}
        </h3>
        <p className="text-xs sm:text-sm text-ivory/65 leading-relaxed line-clamp-2 mb-2 sm:mb-4 hidden sm:block">
          {description}
        </p>
        <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-gold/90">
          {serviceCount} treatments
        </p>
      </div>
    </Link>
  );
}

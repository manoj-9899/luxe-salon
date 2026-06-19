import Image from "next/image";
import type { Testimonial } from "@/data/testimonials";
import { StarRating } from "@/components/ui/star-rating";
import { cn } from "@/lib/utils";

export function TestimonialCard({
  testimonial,
  dark,
  featured,
  compact,
}: {
  testimonial: Testimonial;
  dark?: boolean;
  featured?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative rounded-sm h-full flex flex-col overflow-hidden",
        compact ? "p-4 sm:p-5" : "p-5 sm:p-8 md:p-10",
        featured && !compact && "md:p-12",
        dark
          ? "bg-surface-dark border border-white/8"
          : "luxury-card"
      )}
    >
      <span
        className={cn(
          "font-display leading-none absolute top-3 right-4 select-none",
          compact ? "text-4xl" : "text-6xl md:text-7xl top-4 right-6",
          dark ? "text-gold/15" : "text-gold/20"
        )}
        aria-hidden
      >
        &ldquo;
      </span>
      <blockquote
        className={cn(
          "font-display italic leading-relaxed flex-1 relative z-10",
          compact
            ? "text-sm sm:text-base line-clamp-4"
            : featured
              ? "text-base sm:text-xl md:text-2xl"
              : "text-base md:text-xl",
          dark ? "text-ivory/90" : "text-warm-900"
        )}
      >
        {testimonial.quote}
      </blockquote>
      <div
        className={cn(
          "flex items-center gap-3 relative z-10 border-t",
          compact ? "mt-4 pt-4" : "mt-8 pt-6",
          dark ? "border-white/8" : "border-warm-300/30"
        )}
      >
        <Image
          src={testimonial.image}
          alt={testimonial.name}
          width={compact ? 40 : 52}
          height={compact ? 40 : 52}
          className="rounded-full object-cover ring-2 ring-gold/30"
        />
        <div>
          <StarRating rating={testimonial.rating} />
          <p
            className={cn(
              "text-sm mt-1.5 font-medium",
              dark ? "text-ivory" : "text-warm-900"
            )}
          >
            {testimonial.name}
          </p>
          <p
            className={cn(
              "text-[10px] mt-0.5 uppercase tracking-[0.18em]",
              dark ? "text-gold/80" : "text-warm-muted"
            )}
          >
            {testimonial.service}
          </p>
        </div>
      </div>
    </div>
  );
}

export function GoogleReviewCard({
  name,
  rating,
  text,
  date,
}: {
  name: string;
  rating: number;
  text: string;
  date: string;
}) {
  return (
    <div className="luxury-card rounded-sm p-7 md:p-8 h-full">
      <div className="flex items-center justify-between mb-4">
        <StarRating rating={rating} />
        <span className="text-[10px] uppercase tracking-[0.18em] text-warm-muted">
          Google
        </span>
      </div>
      <p className="font-display italic text-warm-900 text-base leading-relaxed mb-5">
        {text}
      </p>
      <p className="text-xs text-warm-muted tracking-wide">
        {name} · {date}
      </p>
    </div>
  );
}

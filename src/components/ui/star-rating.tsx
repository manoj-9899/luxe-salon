import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  max?: number;
  showValue?: boolean;
  className?: string;
}

export function StarRating({
  rating,
  max = 5,
  showValue,
  className,
}: StarRatingProps) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "h-4 w-4",
            i < Math.floor(rating)
              ? "fill-gold-text text-gold-text"
              : "fill-none text-warm-300"
          )}
        />
      ))}
      {showValue && (
        <span className="ml-1 font-display text-2xl text-gold-text">{rating}</span>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function StickyServiceBar({
  name,
  price,
  slug,
}: {
  name: string;
  price: number;
  slug: string;
}) {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[200] md:hidden border-t border-gold/30 bg-black/95 backdrop-blur-md p-3 flex items-center justify-between gap-4 safe-bottom"
      role="region"
      aria-label={`Book ${name}`}
    >
      <div className="min-w-0">
        <p className="text-ivory text-sm font-medium truncate">{name}</p>
        <p className="text-gold text-xs">{formatPrice(price)}</p>
      </div>
      <Button asChild size="sm" className="shrink-0">
        <Link href={`/book-appointment?service=${slug}`}>Book</Link>
      </Button>
    </div>
  );
}

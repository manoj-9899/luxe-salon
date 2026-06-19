"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GalleryGrid } from "@/components/business/gallery-grid";
import { BridalSpotlight } from "@/components/sections/bridal-highlight";
import type { GalleryCategoryOption, PublicGalleryImage } from "@/lib/content/types";
import { cn } from "@/lib/utils";

export function GalleryPageContent({
  images,
  categories,
  activeCategory = "all",
}: {
  images: PublicGalleryImage[];
  categories: GalleryCategoryOption[];
  activeCategory?: string;
}) {
  const pathname = usePathname();

  return (
    <>
      <div className="sticky top-[72px] lg:top-[88px] z-50 bg-ivory border-b border-warm-300/40 py-4 -mx-5 px-5 md:-mx-12 md:px-12">
        <div className="flex gap-1 overflow-x-auto snap-x luxury-scroll max-w-[1200px] mx-auto">
          {categories.map((cat) => {
            const href = cat.slug === "all" ? "/gallery" : `/gallery/${cat.slug}`;
            const isActive =
              (cat.slug === "all" && pathname === "/gallery") ||
              pathname === `/gallery/${cat.slug}`;
            return (
              <Link
                key={cat.slug}
                href={href}
                className={cn(
                  "px-4 py-2 min-h-11 inline-flex items-center text-sm whitespace-nowrap snap-center border-b-2 transition-colors",
                  isActive
                    ? "border-gold text-gold-text"
                    : "border-transparent text-warm-muted hover:text-gold-text"
                )}
              >
                {cat.label}
              </Link>
            );
          })}
        </div>
      </div>
      <div className="mt-8">
        <GalleryGrid images={images} />
      </div>
      {activeCategory === "bridal" && <BridalSpotlight />}
    </>
  );
}

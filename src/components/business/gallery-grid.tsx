"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { PublicGalleryImage } from "@/lib/content/types";
import { cn } from "@/lib/utils";

export function GalleryGrid({ images }: { images: PublicGalleryImage[] }) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3">
        {images.map((img, i) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setLightbox(i)}
            className={cn(
              "group relative aspect-[3/4] overflow-hidden rounded-sm focus:outline-none focus:ring-2 focus:ring-gold/50",
              i === 0 && "md:col-span-2 md:row-span-2"
            )}
            aria-label={`View ${img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              sizes="(max-width:768px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4 md:p-5">
              <span className="text-[10px] uppercase tracking-[0.18em] text-ivory/90 capitalize">
                {img.category}
              </span>
            </div>
          </button>
        ))}
      </div>

      <Dialog open={lightbox !== null} onOpenChange={() => setLightbox(null)}>
        <DialogContent className="max-w-4xl p-0 bg-black border border-white/10 overflow-hidden rounded-sm max-h-[90dvh] flex flex-col">
          <DialogTitle className="sr-only">
            {lightbox !== null ? images[lightbox].alt : "Gallery image"}
          </DialogTitle>
          {lightbox !== null && (
            <div className="relative w-full max-h-[85dvh] aspect-[3/4] md:aspect-video shrink-0">
              <Image
                src={images[lightbox].src}
                alt={images[lightbox].alt}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 896px"
              />
              <button
                type="button"
                className="absolute left-2 top-1/2 -translate-y-1/2 min-h-11 min-w-11 inline-flex items-center justify-center text-white/70 hover:text-gold transition-colors"
                onClick={() =>
                  setLightbox((lightbox - 1 + images.length) % images.length)
                }
                aria-label="Previous image"
              >
                <ChevronLeft className="h-8 w-8" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 min-h-11 min-w-11 inline-flex items-center justify-center text-white/70 hover:text-gold transition-colors"
                onClick={() => setLightbox((lightbox + 1) % images.length)}
                aria-label="Next image"
              >
                <ChevronRight className="h-8 w-8" strokeWidth={1.5} />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

export function GalleryStrip({
  images,
  href,
}: {
  images: { src: string; alt: string }[];
  href: string;
}) {
  return (
    <>
      {/* Mobile: compact 2×2 grid */}
      <Link href={href} className="block md:hidden group">
        <div className="grid grid-cols-2 gap-2">
          {images.slice(0, 4).map((img) => (
            <div
              key={img.src}
              className="relative aspect-[3/4] overflow-hidden rounded-sm"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
          ))}
        </div>
      </Link>
      {/* Desktop: horizontal strip */}
      <Link href={href} className="hidden md:block group">
        <div className="flex gap-3 md:gap-4 overflow-x-auto pb-3 luxury-scroll snap-x snap-mandatory -mx-1 px-1">
        {images.map((img, i) => (
          <div
            key={img.src}
            className={cn(
              "relative shrink-0 overflow-hidden rounded-sm snap-center transition-transform duration-500 group-hover:scale-[0.99]",
              i === 0
                ? "w-56 md:w-72 aspect-[3/4]"
                : "w-44 md:w-56 aspect-[3/4]"
            )}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="300px"
            />
            <div className="absolute inset-0 border border-transparent group-hover:border-gold/30 transition-colors duration-500 rounded-sm" />
          </div>
        ))}
      </div>
    </Link>
    </>
  );
}

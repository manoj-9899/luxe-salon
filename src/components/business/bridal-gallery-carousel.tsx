"use client";

import Image from "next/image";
import type { PublicGalleryImage } from "@/lib/content/types";

export function BridalGalleryCarousel({ images }: { images: PublicGalleryImage[] }) {
  const display = images.slice(0, 6);

  if (display.length === 0) return null;

  return (
    <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory luxury-scroll -mx-4 px-4 pb-2 md:mx-0 md:px-0">
      {display.map((img) => (
        <div
          key={img.id}
          className="relative shrink-0 w-[min(72vw,280px)] md:w-64 aspect-[3/4] snap-center overflow-hidden rounded-sm img-editorial"
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            className="object-cover"
            sizes="280px"
          />
        </div>
      ))}
    </div>
  );
}

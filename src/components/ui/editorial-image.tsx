import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function EditorialImage({
  src,
  alt,
  className,
  aspect = "4/5",
  priority,
  sizes,
}: {
  src: string;
  alt: string;
  className?: string;
  aspect?: "4/5" | "3/4" | "16/9" | "square";
  priority?: boolean;
  sizes?: string;
}) {
  const aspectClass = {
    "4/5": "aspect-[4/5]",
    "3/4": "aspect-[3/4]",
    "16/9": "aspect-video",
    square: "aspect-square",
  }[aspect];

  return (
    <div className={cn("img-editorial relative overflow-hidden rounded-sm", aspectClass, className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        sizes={sizes ?? "(max-width:768px) 100vw, 50vw"}
      />
    </div>
  );
}

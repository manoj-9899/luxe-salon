"use client";

import Image from "next/image";
import Link from "next/link";
import type { PublicStaffMember } from "@/lib/content/types-staff";
import { cn } from "@/lib/utils";

export function TeamCarousel({ members }: { members: PublicStaffMember[] }) {
  if (members.length === 0) return null;

  return (
    <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory luxury-scroll -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 md:overflow-visible">
      {members.map((member) => (
        <article
          key={member.id}
          className={cn(
            "shrink-0 w-[min(72vw,240px)] snap-center md:w-auto",
            "luxury-card rounded-sm p-4 flex flex-col"
          )}
        >
          <div className="relative aspect-[4/5] max-h-[200px] w-full overflow-hidden rounded-sm mb-4">
            <Image
              src={member.image}
              alt={member.name}
              fill
              className="object-cover object-top"
              sizes="240px"
            />
          </div>
          <h3 className="font-display text-lg tracking-[-0.02em] leading-tight">
            {member.name}
          </h3>
          <p className="text-gold-text type-overline text-[0.625rem] mt-1">
            {member.roleLabel}
          </p>
          <p className="text-xs text-warm-700 mt-2 leading-relaxed line-clamp-2 flex-1">
            {member.bio || member.specialty}
          </p>
          {member.experienceLabel && (
            <p className="text-[10px] text-warm-muted mt-2 uppercase tracking-[0.14em]">
              {member.experienceLabel}
            </p>
          )}
          {member.instagramUrl && (
            <Link
              href={member.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] text-gold-text hover:underline mt-3 uppercase tracking-[0.16em]"
            >
              Instagram
            </Link>
          )}
        </article>
      ))}
    </div>
  );
}

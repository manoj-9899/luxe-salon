"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { copy } from "@/data/copy";
import { cn } from "@/lib/utils";

export function CollapsibleMap({
  address,
  directionsUrl,
  children,
}: {
  address: string;
  directionsUrl: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="md:hidden">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="w-full flex items-center justify-between gap-3 py-4 border-t border-warm-300/40 text-left"
          aria-expanded={open}
        >
          <span>
            <span className="type-overline text-gold-text block mb-1">Location</span>
            <span className="text-sm text-warm-700 leading-relaxed">{address}</span>
          </span>
          <ChevronDown
            className={cn(
              "h-5 w-5 text-gold-text shrink-0 transition-transform duration-300",
              open && "rotate-180"
            )}
          />
        </button>
        {open && (
          <div className="pb-6">
            {children}
            <div className="mt-4 text-center">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-luxury"
              >
                {copy.contact.map.directions}
              </a>
            </div>
          </div>
        )}
      </div>

      <div className="hidden md:block">
        {children}
        <div className="mt-6 text-center">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-luxury"
          >
            {copy.contact.map.directions}
          </a>
        </div>
      </div>
    </>
  );
}

"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { bridalPackages } from "@/data/bridal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Price } from "@/components/ui/price";
import { BridalPackageCard } from "@/components/business/bridal-package-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function BridalPackagesDisplay() {
  const defaultOpen =
    bridalPackages.find((p) => p.featured)?.id ?? bridalPackages[0]?.id ?? "signature";

  return (
    <>
      <div className="md:hidden">
        <Accordion type="single" collapsible defaultValue={defaultOpen}>
          {bridalPackages.map((pkg) => (
            <AccordionItem
              key={pkg.id}
              value={pkg.id}
              className="border-white/10"
            >
              <AccordionTrigger className="text-ivory hover:text-champagne py-4 [&>svg]:text-gold">
                <div className="flex flex-1 items-start justify-between gap-3 pr-2 text-left">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-display text-lg tracking-[-0.02em]">
                        {pkg.name}
                      </p>
                      {pkg.featured && (
                        <Badge className="text-[9px] py-0">Popular</Badge>
                      )}
                    </div>
                    <p className="text-xs text-warm-500 mt-1 leading-relaxed line-clamp-2">
                      {pkg.tagline}
                    </p>
                  </div>
                  <Price amount={pkg.price} className="shrink-0 text-sm" />
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-ivory/75 pb-6">
                <ul className="space-y-2.5 mb-6">
                  {pkg.inclusions.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm">
                      <Check
                        className="h-4 w-4 text-gold shrink-0 mt-0.5"
                        strokeWidth={1.5}
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="w-full" size="lg">
                  <Link href={`/bridal?package=${pkg.id}#inquiry`}>
                    Request Consultation
                  </Link>
                </Button>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <div className="hidden md:grid md:grid-cols-3 gap-6">
        {bridalPackages.map((pkg) => (
          <BridalPackageCard key={pkg.id} pkg={pkg} />
        ))}
      </div>
    </>
  );
}

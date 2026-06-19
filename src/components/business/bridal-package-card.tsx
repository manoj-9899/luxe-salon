import Link from "next/link";
import type { BridalPackage } from "@/data/bridal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Price } from "@/components/ui/price";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function BridalPackageCard({
  pkg,
  onEnquire,
}: {
  pkg: BridalPackage;
  onEnquire?: (id: string) => void;
}) {
  return (
    <div
      className={cn(
        "relative rounded-sm border flex flex-col h-full overflow-hidden transition-all duration-500",
        pkg.featured
          ? "bg-black border-gold/60 shadow-[0_0_0_1px_rgba(201,168,106,0.2),0_24px_64px_rgba(0,0,0,0.4)]"
          : "bg-surface-dark border-white/10 hover:border-gold/30"
      )}
    >
      {pkg.featured && (
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      )}
      <div className="p-8 md:p-10 flex flex-col flex-1">
        {pkg.featured && (
          <Badge className="mb-5 self-start">Signature Package</Badge>
        )}
        <h3 className="font-display text-2xl md:text-3xl text-ivory mb-1 tracking-[-0.02em]">
          {pkg.name}
        </h3>
        <p className="text-sm text-warm-500 mb-6 leading-relaxed">
          {pkg.tagline}
        </p>
        <div className="mb-8 pb-8 border-b border-white/8">
          <Price amount={pkg.price} large />
        </div>
        <ul className="space-y-3.5 mb-10 flex-1">
          {pkg.inclusions.map((item) => (
            <li key={item} className="flex gap-3 text-sm text-ivory/70">
              <Check className="h-4 w-4 text-gold shrink-0 mt-0.5" strokeWidth={1.5} />
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
        <Button
          variant={pkg.featured ? "primary" : "outline"}
          className="w-full"
          size="lg"
          asChild={!onEnquire}
          onClick={onEnquire ? () => onEnquire(pkg.id) : undefined}
        >
          {onEnquire ? (
            <span>Request Consultation</span>
          ) : (
            <Link href={`/bridal?package=${pkg.id}#inquiry`}>
              Request Consultation
            </Link>
          )}
        </Button>
      </div>
    </div>
  );
}

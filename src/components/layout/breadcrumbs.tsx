import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  className,
  dark = false,
}: {
  items: BreadcrumbItem[];
  className?: string;
  dark?: boolean;
}) {
  const schemaItems = items.map((item) => ({
    name: item.label,
    url: item.href,
  }));

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(schemaItems)} />
      <nav aria-label="Breadcrumb" className={cn("text-sm", className)}>
        <ol
          className={cn(
            "flex flex-wrap items-center gap-1.5",
            dark ? "text-ivory/75" : "text-warm-muted"
          )}
        >
          {items.map((item, i) => {
            const isLast = i === items.length - 1;
            return (
              <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
                {i > 0 && (
                  <ChevronRight
                    className={cn(
                      "h-3.5 w-3.5 hidden sm:block",
                      dark ? "text-ivory/50" : "text-warm-muted"
                    )}
                    aria-hidden
                  />
                )}
                {isLast || !item.href ? (
                  <span
                    className={cn(
                      "font-medium",
                      dark ? "text-ivory" : "text-warm-900"
                    )}
                    aria-current="page"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "transition-colors",
                      dark ? "hover:text-gold" : "hover:text-gold-text"
                    )}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
        {items.length > 1 && items[items.length - 2]?.href && (
          <div className="sm:hidden mt-1">
            <Link
              href={items[items.length - 2]!.href!}
              className={cn(
                "transition-colors",
                dark ? "text-ivory/75 hover:text-gold" : "text-warm-muted hover:text-gold-text"
              )}
            >
              ‹ {items[items.length - 2]?.label}
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { adminNavLinks } from "@/lib/admin/nav";

export function AdminNav() {
  const pathname = usePathname();

  const isActive = (href: string, exact: boolean) => {
    if (exact) return pathname === href;
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <nav
      className="sticky top-0 z-40 border-b border-warm-300/30 bg-white shadow-sm"
      aria-label="Admin sections"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex gap-1 overflow-x-auto luxury-scroll">
        {adminNavLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "px-4 py-3 min-h-11 inline-flex items-center text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap border-b-2 transition-colors shrink-0",
              isActive(link.href, link.exact)
                ? "border-gold text-warm-900"
                : "border-transparent text-warm-muted hover:text-gold-text"
            )}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

import Link from "next/link";
import { LogOut } from "lucide-react";
import { siteConfig } from "@/data/site";
import { AdminNav } from "@/components/admin/admin-nav";

const headerActionClass =
  "inline-flex items-center gap-1.5 min-h-11 px-3 text-xs text-ivory/70 hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 rounded-sm";

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ivory">
      <Link
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[500] focus:px-4 focus:py-2 focus:bg-gold focus:text-black focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </Link>
      <header className="bg-black text-ivory border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg tracking-tight">{siteConfig.shortName}</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-warm-500">Staff dashboard</p>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <Link href="/" className={headerActionClass}>
              View website
            </Link>
            <form action="/auth/logout" method="POST">
              <button type="submit" className={headerActionClass}>
                <LogOut className="h-4 w-4" aria-hidden />
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <AdminNav />
      <main id="admin-main" className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10">
        {children}
      </main>
    </div>
  );
}

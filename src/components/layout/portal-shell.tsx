import Link from "next/link";
import { LogOut } from "lucide-react";

export function PortalShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <Link
        href="#portal-main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[500] focus:px-4 focus:py-2 focus:bg-gold focus:text-black focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </Link>
      <header className="bg-black text-ivory border-b border-white/10">
        <div className="mx-auto max-w-3xl px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg tracking-tight">{title}</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-warm-500">{subtitle}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/"
              className="inline-flex items-center min-h-11 px-3 text-xs text-ivory/70 hover:text-gold transition-colors"
            >
              Website
            </Link>
            <form action="/auth/logout" method="POST">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 min-h-11 px-3 text-xs text-ivory/70 hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 rounded-sm"
              >
                <LogOut className="h-4 w-4" aria-hidden />
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main id="portal-main" className="flex-1 mx-auto w-full max-w-3xl px-6 py-12">
        {children}
      </main>
    </div>
  );
}

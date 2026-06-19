"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { categories } from "@/data/services";
import { navLinks } from "@/data/site";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { isNavActive, mobileNavGroups } from "@/lib/nav-utils";
import { cn } from "@/lib/utils";

function NavLink({
  href,
  children,
  onNavigate,
  highlight,
  className,
  pathname,
}: {
  href: string;
  children: React.ReactNode;
  onNavigate?: () => void;
  highlight?: boolean;
  className?: string;
  pathname: string;
}) {
  const active = isNavActive(pathname, href);

  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex py-3 text-[15px] transition-colors min-h-[44px] items-center border-l-2 pl-4 -ml-px",
        active
          ? "border-gold text-gold font-medium"
          : "border-transparent text-ivory/80 hover:text-ivory",
        highlight && !active && "text-champagne italic font-display text-base",
        className
      )}
    >
      {children}
    </Link>
  );
}

function DesktopNavLink({
  href,
  children,
  highlight,
  pathname,
}: {
  href: string;
  children: React.ReactNode;
  highlight?: boolean;
  pathname: string;
}) {
  const active = isNavActive(pathname, href);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "nav-link text-[13px] tracking-[0.06em] transition-colors relative",
        active
          ? "text-gold"
          : highlight
            ? "text-gold hover:text-champagne"
            : "text-ivory/85 hover:text-ivory"
      )}
    >
      {children}
      {active && (
        <span className="absolute -bottom-1 left-0 right-0 h-px bg-gold/70" aria-hidden />
      )}
    </Link>
  );
}

export function Header() {
  const pathname = usePathname() ?? "";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuPathname, setMenuPathname] = useState("");
  const [megaOpen, setMegaOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isMobileMenuActive = mobileOpen && menuPathname === pathname;

  const openMobile = () => {
    setMenuPathname(pathname);
    setMobileOpen(true);
  };

  const closeMobile = () => setMobileOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuActive ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuActive]);

  useEffect(() => {
    if (!isMobileMenuActive) return;

    const drawer = drawerRef.current;
    const focusable = drawer?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    focusable?.[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuActive]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-500",
          scrolled || isMobileMenuActive
            ? "bg-black/92 backdrop-blur-md border-b border-white/5 py-3"
            : "bg-gradient-to-b from-black/50 to-transparent py-5 md:py-6"
        )}
      >
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-4 sm:px-6 md:px-12 lg:px-16">
          <Logo />

          <nav className="hidden lg:flex items-center gap-10" aria-label="Main">
            {navLinks.map((link) =>
              "mega" in link && link.mega ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <DesktopNavLink href={link.href} pathname={pathname}>
                    {link.label}
                  </DesktopNavLink>
                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 12 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-5 w-[680px]"
                      >
                        <div className="bg-surface-dark/98 backdrop-blur-xl border border-white/8 rounded-sm p-8 grid grid-cols-2 gap-x-10 gap-y-6 shadow-[0_24px_64px_rgba(0,0,0,0.5)]">
                          {categories.map((cat) => (
                            <div key={cat.slug}>
                              <Link
                                href={`/services/${cat.slug}`}
                                aria-current={
                                  pathname.startsWith(`/services/${cat.slug}`)
                                    ? "page"
                                    : undefined
                                }
                                className={cn(
                                  "font-display text-lg mb-1.5 block transition-colors",
                                  pathname.startsWith(`/services/${cat.slug}`)
                                    ? "text-gold"
                                    : "text-ivory hover:text-champagne"
                                )}
                              >
                                {cat.name}
                              </Link>
                              <p className="text-xs text-warm-500 leading-relaxed">
                                {cat.shortDescription}
                              </p>
                            </div>
                          ))}
                          <div className="col-span-2 pt-4 border-t border-white/8">
                            <Link href="/services" className="link-luxury text-[10px]">
                              All Services
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <DesktopNavLink
                  key={link.href}
                  href={link.href}
                  highlight={"highlight" in link && link.highlight}
                  pathname={pathname}
                >
                  {"highlight" in link && link.highlight ? "Bridal Studio" : link.label}
                </DesktopNavLink>
              )
            )}
          </nav>

          <div className="flex items-center gap-3">
            <Button asChild className="hidden lg:inline-flex" size="sm">
              <Link href="/book-appointment">Book</Link>
            </Button>
            <button
              ref={menuButtonRef}
              type="button"
              className="lg:hidden text-ivory min-h-11 min-w-11 inline-flex items-center justify-center -mr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 rounded-sm"
              onClick={openMobile}
              aria-label="Open menu"
              aria-expanded={isMobileMenuActive}
              aria-controls="mobile-nav-drawer"
            >
              <Menu className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuActive && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[300] bg-black/70 backdrop-blur-sm lg:hidden"
              onClick={closeMobile}
              aria-hidden
            />
            <motion.div
              ref={drawerRef}
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-[300] w-[min(88vw,380px)] bg-black flex flex-col lg:hidden border-l border-white/8"
            >
              <div className="flex items-center justify-between p-5 border-b border-white/8">
                <Logo />
                <button
                  type="button"
                  onClick={closeMobile}
                  aria-label="Close menu"
                  className="text-ivory min-h-11 min-w-11 inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 rounded-sm"
                >
                  <X className="h-6 w-6" strokeWidth={1.5} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-5 py-6" aria-label="Mobile">
                <NavLink href="/" pathname={pathname} onNavigate={closeMobile} className="font-display text-xl tracking-[-0.02em] mb-2">
                  Home
                </NavLink>

                {mobileNavGroups.map((group) => (
                  <div key={group.label} className="mt-8 first:mt-6">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-warm-500 mb-2 px-4">
                      {group.label}
                    </p>
                    <div className="space-y-0.5">
                      {group.links.map((link) => (
                        <NavLink
                          key={link.href}
                          href={link.href}
                          pathname={pathname}
                          onNavigate={closeMobile}
                          highlight={"highlight" in link && link.highlight}
                        >
                          {link.label}
                        </NavLink>
                      ))}
                      {"serviceCategories" in group &&
                        group.serviceCategories &&
                        categories.map((cat) => (
                          <NavLink
                            key={cat.slug}
                            href={`/services/${cat.slug}`}
                            pathname={pathname}
                            onNavigate={closeMobile}
                          >
                            {cat.name}
                          </NavLink>
                        ))}
                    </div>
                  </div>
                ))}
              </nav>

              <div className="p-5 border-t border-white/8 safe-bottom">
                <Button asChild className="w-full" size="lg">
                  <Link href="/book-appointment" onClick={closeMobile}>
                    Book Appointment
                  </Link>
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

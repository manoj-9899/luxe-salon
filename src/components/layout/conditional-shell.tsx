"use client";

import { usePathname } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";

/** Routes that use their own chrome — no public header/footer/FAB */
function isPortalRoute(pathname: string | null): boolean {
  if (!pathname) return false;
  return (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/auth") ||
    pathname.startsWith("/staff") ||
    pathname.startsWith("/account")
  );
}

export function ConditionalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (isPortalRoute(pathname)) {
    return <>{children}</>;
  }

  return <AppShell>{children}</AppShell>;
}

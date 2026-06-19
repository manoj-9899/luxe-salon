"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const SERVICE_DETAIL_PATTERN = /^\/services\/[^/]+\/[^/]+$/;

export function MobileMain({
  children,
  id = "main-content",
}: {
  children: React.ReactNode;
  id?: string;
}) {
  const pathname = usePathname() ?? "";
  const isBooking = pathname.startsWith("/book-appointment");
  const isContact = pathname === "/contact";
  const isServiceDetail = SERVICE_DETAIL_PATTERN.test(pathname);
  const needsStickyPadding = !isBooking && !isContact && !isServiceDetail;

  return (
    <main
      id={id}
      className={cn(
        "flex-1 lg:pb-0",
        isBooking && "pb-8",
        isServiceDetail && "pb-0",
        needsStickyPadding &&
          "pb-[calc(52px+env(safe-area-inset-bottom,0px))]"
      )}
    >
      {children}
    </main>
  );
}

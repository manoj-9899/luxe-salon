"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const SERVICE_DETAIL_PATTERN = /^\/services\/[^/]+\/[^/]+$/;

const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hi Luxe Studio, I have a question.")}`;

export function WhatsAppFAB() {
  const pathname = usePathname();
  const isBooking = pathname.startsWith("/book-appointment");
  const isContact = pathname === "/contact";
  const isServiceDetail = SERVICE_DETAIL_PATTERN.test(pathname);

  if (isBooking || isContact) return null;

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "hidden lg:flex fixed z-[600] h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_8px_24px_rgba(37,211,102,0.35)] transition-all duration-300 hover:scale-105 active:scale-95",
        isServiceDetail ? "bottom-8 right-8" : "bottom-8 right-8"
      )}
      aria-label="Message us on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={1.5} />
    </a>
  );
}

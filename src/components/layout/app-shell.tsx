import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileMain } from "@/components/layout/mobile-main";
import { StickyMobileBar } from "@/components/layout/sticky-mobile-bar";
import { WhatsAppFAB } from "@/components/layout/whatsapp-fab";

export function AppShell({
  children,
  hideSticky,
}: {
  children: React.ReactNode;
  hideSticky?: boolean;
}) {
  return (
    <>
      <Link
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[500] focus:px-4 focus:py-2 focus:bg-gold focus:text-black focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </Link>
      <Header />
      <MobileMain>{children}</MobileMain>
      <Footer />
      {!hideSticky && <StickyMobileBar />}
      <WhatsAppFAB />
    </>
  );
}

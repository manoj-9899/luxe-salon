import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Logo } from "@/components/layout/logo";
import { PageContainer, GoldRule } from "@/components/layout/section";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-black text-warm-500 pt-8 pb-6 md:pt-12 md:pb-8 border-t border-gold/15">
      <PageContainer>
        <div className="max-w-md mx-auto md:max-w-none md:mx-0 text-center md:text-left">
          <Logo className="mb-6 inline-flex md:block" />

          <address className="not-italic space-y-3 text-sm leading-relaxed mb-6">
            <p>
              <Link
                href="/contact#map"
                className="hover:text-gold transition-colors duration-300"
              >
                {siteConfig.address.full}
              </Link>
            </p>
            <p>
              <a
                href={`tel:${siteConfig.phone}`}
                className="text-ivory/90 hover:text-gold transition-colors duration-300"
              >
                {siteConfig.phoneDisplay}
              </a>
            </p>
          </address>

          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center md:justify-start gap-2 text-ivory/80 hover:text-gold transition-colors duration-300 min-h-11 min-w-11 md:min-h-0 md:min-w-0"
            aria-label="Follow Luxe Studio on Instagram"
          >
            <InstagramIcon className="h-5 w-5" />
            <span className="text-sm md:sr-only">Instagram</span>
          </a>
        </div>

        <GoldRule wide className="my-6 md:my-8 opacity-40" />
        <p className="text-[11px] tracking-wide text-center md:text-left">
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
      </PageContainer>
    </footer>
  );
}

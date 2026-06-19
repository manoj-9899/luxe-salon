import { Inter, Playfair_Display } from "next/font/google";
import { ConditionalShell } from "@/components/layout/conditional-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { localBusinessJsonLd, rootMetadata, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata = rootMetadata;

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${playfair.variable} h-full`}>
      <body className="min-h-full flex flex-col font-body antialiased">
        <JsonLd data={[websiteJsonLd(), localBusinessJsonLd()]} />
        <ConditionalShell>{children}</ConditionalShell>
      </body>
    </html>
  );
}

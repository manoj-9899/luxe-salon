import type { PublicService } from "@/lib/content/types";
import type { PublicBusinessSettings } from "@/lib/content/types-staff";
import type { BridalFaq } from "@/data/bridal";
import { siteConfig } from "@/data/site";
import { absoluteUrl, businessId, localArea, siteUrl } from "@/lib/seo/constants";

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "en-IN",
    publisher: { "@id": businessId },
  };
}

export function localBusinessJsonLd(settings?: PublicBusinessSettings) {
  const name = settings?.salonName ?? siteConfig.name;
  const phone = settings?.phone ?? siteConfig.phone;
  const email = settings?.email ?? siteConfig.email;
  const address = settings?.address ?? {
    street: siteConfig.address.street,
    city: siteConfig.address.city,
    state: siteConfig.address.state,
    pin: siteConfig.address.pin,
    country: siteConfig.address.country,
    full: siteConfig.address.full,
  };

  const sameAs = [
    settings?.social.instagram ?? siteConfig.social.instagram,
    settings?.social.facebook ?? siteConfig.social.facebook,
    settings?.googleMapsUrl ?? siteConfig.social.google,
    settings?.social.youtube,
  ].filter((url): url is string => Boolean(url));

  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": businessId,
    name,
    alternateName: siteConfig.shortName,
    description: siteConfig.description,
    url: siteUrl,
    telephone: phone,
    email,
    image: absoluteUrl("/opengraph-image"),
    logo: absoluteUrl("/icon"),
    priceRange: "₹₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, Credit Card, UPI",
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: localArea.neighborhood,
      addressRegion: address.state,
      postalCode: address.pin,
      addressCountry: address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 17.4326,
      longitude: 78.4071,
    },
    areaServed: [
      { "@type": "City", name: localArea.city },
      { "@type": "Place", name: localArea.neighborhood },
      { "@type": "AdministrativeArea", name: localArea.state },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "10:00",
        closes: "18:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: siteConfig.rating.score,
      reviewCount: siteConfig.rating.count,
      bestRating: 5,
      worstRating: 1,
    },
    sameAs,
    hasMap: absoluteUrl("/contact#map"),
    knowsAbout: [
      "Hair styling",
      "Bridal makeup",
      "Skin care",
      "Spa treatments",
      "Luxury grooming",
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; url?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { item: absoluteUrl(item.url) } : {}),
    })),
  };
}

export function serviceJsonLd(service: PublicService, categoryLabel: string) {
  const path = `/services/${service.category}/${service.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absoluteUrl(`${path}#service`),
    name: service.name,
    description: service.description,
    url: absoluteUrl(path),
    image: service.image,
    serviceType: categoryLabel,
    category: categoryLabel,
    provider: { "@id": businessId },
    areaServed: {
      "@type": "City",
      name: localArea.city,
    },
    offers: {
      "@type": "Offer",
      price: service.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: absoluteUrl("/book-appointment"),
      eligibleRegion: {
        "@type": "Country",
        name: localArea.country,
      },
    },
    termsOfService: absoluteUrl("/legal/terms-of-service"),
  };
}

export function faqJsonLd(faqs: BridalFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export type SchemaGraph = Record<string, unknown>;

export function combineSchemas(...schemas: SchemaGraph[]): SchemaGraph[] {
  return schemas;
}

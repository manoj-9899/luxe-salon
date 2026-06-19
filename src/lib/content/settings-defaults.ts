import { siteConfig } from "@/data/site";
import { copy } from "@/data/copy";
import type { DayHours, WeekHours } from "@/lib/content/types-staff";

export interface BusinessSettingsDefaults {
  salonName: string;
  tagline: string;
  phone: string;
  email: string;
  addressStreet: string;
  addressCity: string;
  addressState: string;
  addressPin: string;
  addressCountry: string;
  googleMapsUrl: string | null;
  hours: WeekHours;
  socialInstagram: string | null;
  socialFacebook: string | null;
  socialWhatsapp: string | null;
  socialYoutube: string | null;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaText: string;
  contactEmail: string;
  bookingEmail: string;
  whatsappNumber: string;
}

export function defaultWeekHours(): WeekHours {
  const weekday: DayHours = { open: "10:00 AM", close: "8:00 PM", closed: false };
  const sunday: DayHours = { open: "10:00 AM", close: "6:00 PM", closed: false };
  return {
    monday: weekday,
    tuesday: weekday,
    wednesday: weekday,
    thursday: weekday,
    friday: weekday,
    saturday: weekday,
    sunday,
  };
}

export function defaultBusinessSettings(): BusinessSettingsDefaults {
  const hero = copy.home.hero;
  return {
    salonName: siteConfig.name,
    tagline: siteConfig.tagline,
    phone: siteConfig.phone,
    email: siteConfig.email,
    addressStreet: siteConfig.address.street,
    addressCity: siteConfig.address.city,
    addressState: siteConfig.address.state,
    addressPin: siteConfig.address.pin,
    addressCountry: siteConfig.address.country,
    googleMapsUrl: siteConfig.social.google ?? null,
    hours: defaultWeekHours(),
    socialInstagram: siteConfig.social.instagram,
    socialFacebook: siteConfig.social.facebook,
    socialWhatsapp: `https://wa.me/${siteConfig.whatsapp}`,
    socialYoutube: null,
    heroTitle: `${hero.headlineLine1} ${hero.headlineLine2}${hero.headlineAccent}`,
    heroSubtitle: hero.subhead,
    heroCtaText: hero.ctaPrimary,
    contactEmail: siteConfig.email,
    bookingEmail: siteConfig.email,
    whatsappNumber: siteConfig.whatsapp,
  };
}

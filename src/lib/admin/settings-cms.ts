import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { siteConfig } from "@/data/site";
import { copy } from "@/data/copy";
import type {
  DayHours,
  DayKey,
  PublicBusinessSettings,
  WeekHours,
} from "@/lib/content/types-staff";
import {
  defaultBusinessSettings,
  defaultWeekHours,
} from "@/lib/content/settings-defaults";
import type { Database } from "@/lib/supabase/types";

const DAY_KEYS: DayKey[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

const DAY_LABELS: Record<DayKey, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

export interface BusinessSettingsAdmin {
  id: string;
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
  updatedAt: string;
}

export type BusinessSettingsInput = Omit<BusinessSettingsAdmin, "id" | "updatedAt">;

export { defaultBusinessSettings };

function parseHours(raw: Record<string, unknown> | null | undefined): WeekHours {
  const defaults = defaultWeekHours();
  if (!raw || typeof raw !== "object") return defaults;

  const result = { ...defaults };
  for (const day of DAY_KEYS) {
    const entry = raw[day];
    if (entry && typeof entry === "object") {
      const e = entry as Record<string, unknown>;
      result[day] = {
        open: typeof e.open === "string" ? e.open : defaults[day].open,
        close: typeof e.close === "string" ? e.close : defaults[day].close,
        closed: Boolean(e.closed),
      };
    }
  }
  return result;
}

function mapRow(row: Database["public"]["Tables"]["business_settings"]["Row"]): BusinessSettingsAdmin {
  return {
    id: row.id,
    salonName: row.salon_name,
    tagline: row.tagline,
    phone: row.phone,
    email: row.email,
    addressStreet: row.address_street,
    addressCity: row.address_city,
    addressState: row.address_state,
    addressPin: row.address_pin,
    addressCountry: row.address_country,
    googleMapsUrl: row.google_maps_url,
    hours: parseHours(row.hours as Record<string, unknown>),
    socialInstagram: row.social_instagram,
    socialFacebook: row.social_facebook,
    socialWhatsapp: row.social_whatsapp,
    socialYoutube: row.social_youtube,
    heroTitle: row.hero_title,
    heroSubtitle: row.hero_subtitle,
    heroCtaText: row.hero_cta_text,
    contactEmail: row.contact_email,
    bookingEmail: row.booking_email,
    whatsappNumber: row.whatsapp_number,
    updatedAt: row.updated_at,
  };
}

function toDbRow(input: BusinessSettingsInput): Database["public"]["Tables"]["business_settings"]["Insert"] {
  return {
    id: "default",
    salon_name: input.salonName,
    tagline: input.tagline,
    phone: input.phone,
    email: input.email,
    address_street: input.addressStreet,
    address_city: input.addressCity,
    address_state: input.addressState,
    address_pin: input.addressPin,
    address_country: input.addressCountry,
    google_maps_url: input.googleMapsUrl,
    hours: input.hours as unknown as Record<string, unknown>,
    social_instagram: input.socialInstagram,
    social_facebook: input.socialFacebook,
    social_whatsapp: input.socialWhatsapp,
    social_youtube: input.socialYoutube,
    hero_title: input.heroTitle,
    hero_subtitle: input.heroSubtitle,
    hero_cta_text: input.heroCtaText,
    contact_email: input.contactEmail,
    booking_email: input.bookingEmail,
    whatsapp_number: input.whatsappNumber,
  };
}

export function formatHoursDisplay(hours: WeekHours): { days: string; time: string }[] {
  const groups: { days: DayKey[]; hours: DayHours }[] = [];

  for (const day of DAY_KEYS) {
    const h = hours[day];
    const last = groups[groups.length - 1];
    if (
      last &&
      last.hours.open === h.open &&
      last.hours.close === h.close &&
      last.hours.closed === h.closed
    ) {
      last.days.push(day);
    } else {
      groups.push({ days: [day], hours: h });
    }
  }

  return groups.map((g) => {
    const label =
      g.days.length === 1
        ? DAY_LABELS[g.days[0]]
        : `${DAY_LABELS[g.days[0]]} – ${DAY_LABELS[g.days[g.days.length - 1]]}`;
    const time = g.hours.closed ? "Closed" : `${g.hours.open} – ${g.hours.close}`;
    return { days: label, time };
  });
}

export function toPublicSettings(admin: BusinessSettingsInput): PublicBusinessSettings {
  const addressFull = `${admin.addressStreet}, ${admin.addressCity}, ${admin.addressState} ${admin.addressPin}`;
  return {
    salonName: admin.salonName,
    tagline: admin.tagline,
    phone: admin.phone,
    phoneDisplay: admin.phone.replace(/^\+91/, "+91 ").replace(/(\d{5})(\d{5})/, "$1 $2"),
    email: admin.email,
    address: {
      street: admin.addressStreet,
      city: admin.addressCity,
      state: admin.addressState,
      pin: admin.addressPin,
      country: admin.addressCountry,
      full: addressFull,
    },
    googleMapsUrl: admin.googleMapsUrl,
    hours: admin.hours,
    hoursDisplay: formatHoursDisplay(admin.hours),
    social: {
      instagram: admin.socialInstagram,
      facebook: admin.socialFacebook,
      whatsapp: admin.socialWhatsapp,
      youtube: admin.socialYoutube,
    },
    hero: {
      title: admin.heroTitle,
      subtitle: admin.heroSubtitle,
      ctaText: admin.heroCtaText,
    },
    contact: {
      contactEmail: admin.contactEmail,
      bookingEmail: admin.bookingEmail,
      whatsappNumber: admin.whatsappNumber,
    },
  };
}

export async function getBusinessSettingsAdmin(): Promise<BusinessSettingsAdmin> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("business_settings")
    .select("*")
    .eq("id", "default")
    .maybeSingle();

  if (error) throw error;

  if (!data) {
    const defaults = defaultBusinessSettings();
    const { data: inserted, error: insertErr } = await supabase
      .from("business_settings")
      .upsert(toDbRow(defaults), { onConflict: "id" })
      .select("*")
      .single();
    if (insertErr) throw insertErr;
    return mapRow(inserted);
  }

  return mapRow(data);
}

export async function updateBusinessSettings(
  input: BusinessSettingsInput
): Promise<BusinessSettingsAdmin> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("business_settings")
    .upsert(toDbRow(input), { onConflict: "id" })
    .select("*")
    .single();
  if (error) throw error;
  return mapRow(data);
}

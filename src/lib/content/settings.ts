import "server-only";
import { cache } from "react";
import {
  defaultBusinessSettings,
  getBusinessSettingsAdmin,
  toPublicSettings,
} from "@/lib/admin/settings-cms";
import type { PublicBusinessSettings } from "@/lib/content/types-staff";
import { siteConfig } from "@/data/site";
import { copy } from "@/data/copy";
import { isSupabaseConfigured } from "@/lib/supabase/admin";

function staticFallbackSettings(): PublicBusinessSettings {
  const defaults = defaultBusinessSettings();
  return toPublicSettings(defaults);
}

export const getPublicSettings = cache(async (): Promise<PublicBusinessSettings> => {
  if (!isSupabaseConfigured()) return staticFallbackSettings();

  try {
    const admin = await getBusinessSettingsAdmin();
    return toPublicSettings(admin);
  } catch {
    return staticFallbackSettings();
  }
});

export interface HeroOverride {
  title: string;
  subtitle: string;
  ctaText: string;
}

export async function getHeroOverride(): Promise<HeroOverride | null> {
  const settings = await getPublicSettings();
  const staticHero = copy.home.hero;
  const staticTitle = `${staticHero.headlineLine1} ${staticHero.headlineLine2}${staticHero.headlineAccent}`;

  if (
    settings.hero.title === staticTitle &&
    settings.hero.subtitle === staticHero.subhead &&
    settings.hero.ctaText === staticHero.ctaPrimary
  ) {
    return null;
  }

  return settings.hero;
}

export interface EmailBranding {
  shortName: string;
  salonName: string;
  addressFull: string;
  phoneDisplay: string;
  email: string;
  hoursLine: string;
}

export async function getEmailBranding(): Promise<EmailBranding> {
  const s = await getPublicSettings();
  return {
    shortName: siteConfig.shortName,
    salonName: s.salonName,
    addressFull: s.address.full,
    phoneDisplay: s.phoneDisplay,
    email: s.email,
    hoursLine: s.hoursDisplay[0]?.time ?? siteConfig.hours[0].time,
  };
}

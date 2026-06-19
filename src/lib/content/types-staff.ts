export type StaffRoleSlug =
  | "senior_stylist"
  | "hair_stylist"
  | "makeup_artist"
  | "bridal_specialist"
  | "nail_technician"
  | "salon_manager";

export interface PublicStaffMember {
  id: string;
  slug: string;
  name: string;
  role: StaffRoleSlug;
  roleLabel: string;
  specialty: string;
  experienceYears: number;
  experienceLabel: string;
  bio: string;
  specializations: string[];
  image: string;
  instagramUrl: string | null;
  isFeatured: boolean;
}

export type DayKey =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export interface DayHours {
  open: string;
  close: string;
  closed: boolean;
}

export type WeekHours = Record<DayKey, DayHours>;

export interface PublicBusinessSettings {
  salonName: string;
  tagline: string;
  phone: string;
  phoneDisplay: string;
  email: string;
  address: {
    street: string;
    city: string;
    state: string;
    pin: string;
    country: string;
    full: string;
  };
  googleMapsUrl: string | null;
  hours: WeekHours;
  hoursDisplay: { days: string; time: string }[];
  social: {
    instagram: string | null;
    facebook: string | null;
    whatsapp: string | null;
    youtube: string | null;
  };
  hero: {
    title: string;
    subtitle: string;
    ctaText: string;
  };
  contact: {
    contactEmail: string;
    bookingEmail: string;
    whatsappNumber: string;
  };
}

export function formatExperience(years: number): string {
  if (years <= 0) return "New talent";
  if (years === 1) return "1 year";
  return `${years} years`;
}

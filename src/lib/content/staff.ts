import "server-only";
import { cache } from "react";
import { team } from "@/data/team";
import { mapStaffRow, STAFF_ROLE_LABELS } from "@/lib/content/mappers";
import type { PublicStaffMember, StaffRoleSlug } from "@/lib/content/types-staff";
import { formatExperience } from "@/lib/content/types-staff";
import { createAdminClient, isSupabaseConfigured } from "@/lib/supabase/admin";
import type { StaffRole } from "@/lib/supabase/types";

function staticRoleFromLabel(role: string): StaffRoleSlug {
  const lower = role.toLowerCase();
  if (lower.includes("bridal")) return "bridal_specialist";
  if (lower.includes("senior") && lower.includes("hair")) return "senior_stylist";
  if (lower.includes("nail")) return "nail_technician";
  if (lower.includes("founder") || lower.includes("director")) return "salon_manager";
  if (lower.includes("skin")) return "makeup_artist";
  return "hair_stylist";
}

function staticFallbackStaff(): PublicStaffMember[] {
  return team.map((m, i) => {
    const role = staticRoleFromLabel(m.role);
    return {
      id: `static-${m.id}`,
      slug: m.name.toLowerCase().replace(/\s+/g, "-"),
      name: m.name,
      role,
      roleLabel: m.role,
      specialty: m.specialty,
      experienceYears: i === 0 ? 12 : 5 + i,
      experienceLabel: formatExperience(i === 0 ? 12 : 5 + i),
      bio: m.specialty,
      specializations: [m.specialty],
      image: m.image,
      instagramUrl: null,
      isFeatured: i < 4,
    };
  });
}

async function fetchActiveStaff(): Promise<PublicStaffMember[]> {
  if (!isSupabaseConfigured()) return staticFallbackStaff();

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("staff_members")
    .select("*")
    .eq("status", "active")
    .order("sort_order");

  if (error || !data?.length) return staticFallbackStaff();
  return data.map(mapStaffRow);
}

export const getActiveStaff = cache(async (): Promise<PublicStaffMember[]> => {
  return fetchActiveStaff();
});

export const getFeaturedStaff = cache(async (limit = 4): Promise<PublicStaffMember[]> => {
  const all = await fetchActiveStaff();
  const featured = all.filter((s) => s.isFeatured);
  return featured.length > 0 ? featured.slice(0, limit) : all.slice(0, limit);
});

export const getStaffBySlug = cache(async (slug: string): Promise<PublicStaffMember | null> => {
  const all = await fetchActiveStaff();
  return all.find((s) => s.slug === slug) ?? null;
});

export async function getBridalSpecialists(limit = 4): Promise<PublicStaffMember[]> {
  const all = await fetchActiveStaff();
  const bridal = all.filter(
    (s) => s.role === "bridal_specialist" || (s.isFeatured && s.role !== "salon_manager")
  );
  return bridal.slice(0, limit);
}

export function staffRoleOptions(): { value: StaffRole; label: string }[] {
  return (Object.keys(STAFF_ROLE_LABELS) as StaffRoleSlug[]).map((value) => ({
    value,
    label: STAFF_ROLE_LABELS[value],
  }));
}

import "server-only";
import { deleteMediaFile } from "@/lib/admin/storage";
import { createAdminClient } from "@/lib/supabase/admin";
import { slugify } from "@/lib/admin/slug";
import type { ContentStatus, StaffRole } from "@/lib/supabase/types";
import type { Database } from "@/lib/supabase/types";

export interface StaffAdminRow {
  id: string;
  fullName: string;
  slug: string;
  photoUrl: string;
  storagePath: string | null;
  role: StaffRole;
  experienceYears: number;
  bio: string;
  specializations: string[];
  instagramUrl: string | null;
  isFeatured: boolean;
  status: ContentStatus;
  sortOrder: number;
  updatedAt: string;
}

export interface ListStaffParams {
  search?: string;
  role?: StaffRole | "all";
  status?: ContentStatus | "all";
  page?: number;
  pageSize?: number;
}

function mapRow(row: Database["public"]["Tables"]["staff_members"]["Row"]): StaffAdminRow {
  return {
    id: row.id,
    fullName: row.full_name,
    slug: row.slug,
    photoUrl: row.photo_url,
    storagePath: row.storage_path,
    role: row.role,
    experienceYears: row.experience_years,
    bio: row.bio,
    specializations: row.specializations ?? [],
    instagramUrl: row.instagram_url,
    isFeatured: row.is_featured,
    status: row.status,
    sortOrder: row.sort_order,
    updatedAt: row.updated_at,
  };
}

export async function listStaffAdmin(params: ListStaffParams = {}) {
  const { search, role = "all", status = "all", page = 1, pageSize = 20 } = params;
  const supabase = createAdminClient();

  let query = supabase
    .from("staff_members")
    .select("*", { count: "exact" })
    .order("sort_order")
    .order("updated_at", { ascending: false });

  if (role !== "all") query = query.eq("role", role);
  if (status !== "all") query = query.eq("status", status);
  if (search?.trim()) {
    query = query.or(
      `full_name.ilike.%${search.trim()}%,slug.ilike.%${search.trim()}%`
    );
  }

  const from = (page - 1) * pageSize;
  query = query.range(from, from + pageSize - 1);

  const { data, error, count } = await query;
  if (error) throw error;

  return {
    items: (data ?? []).map(mapRow),
    total: count ?? 0,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil((count ?? 0) / pageSize)),
  };
}

export async function getStaffById(id: string): Promise<StaffAdminRow | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("staff_members")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data ? mapRow(data) : null;
}

export interface StaffInput {
  slug?: string;
  fullName: string;
  photoUrl: string;
  storagePath?: string | null;
  role: StaffRole;
  experienceYears: number;
  bio?: string;
  specializations?: string[];
  instagramUrl?: string | null;
  isFeatured?: boolean;
  status?: ContentStatus;
}

export async function createStaff(input: StaffInput): Promise<StaffAdminRow> {
  const supabase = createAdminClient();
  const slug = input.slug?.trim() || slugify(input.fullName);

  const { data: maxSort } = await supabase
    .from("staff_members")
    .select("sort_order")
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { data, error } = await supabase
    .from("staff_members")
    .insert({
      full_name: input.fullName,
      slug,
      photo_url: input.photoUrl,
      storage_path: input.storagePath ?? null,
      role: input.role,
      experience_years: input.experienceYears,
      bio: input.bio ?? "",
      specializations: input.specializations ?? [],
      instagram_url: input.instagramUrl ?? null,
      is_featured: input.isFeatured ?? false,
      status: input.status ?? "active",
      sort_order: (maxSort?.sort_order ?? 0) + 1,
    })
    .select("*")
    .single();

  if (error) throw error;
  return mapRow(data);
}

export async function updateStaff(
  id: string,
  input: Partial<StaffInput>
): Promise<StaffAdminRow> {
  const supabase = createAdminClient();
  const patch: Database["public"]["Tables"]["staff_members"]["Update"] = {};

  if (input.slug !== undefined) patch.slug = input.slug;
  if (input.fullName !== undefined) patch.full_name = input.fullName;
  if (input.photoUrl !== undefined) patch.photo_url = input.photoUrl;
  if (input.storagePath !== undefined) patch.storage_path = input.storagePath;
  if (input.role !== undefined) patch.role = input.role;
  if (input.experienceYears !== undefined) patch.experience_years = input.experienceYears;
  if (input.bio !== undefined) patch.bio = input.bio;
  if (input.specializations !== undefined) patch.specializations = input.specializations;
  if (input.instagramUrl !== undefined) patch.instagram_url = input.instagramUrl;
  if (input.isFeatured !== undefined) patch.is_featured = input.isFeatured;
  if (input.status !== undefined) patch.status = input.status;

  const existing = await getStaffById(id);

  const { data, error } = await supabase
    .from("staff_members")
    .update(patch)
    .eq("id", id)
    .select("*")
    .single();

  if (error) throw error;

  if (
    input.photoUrl &&
    existing?.storagePath &&
    input.storagePath !== existing.storagePath
  ) {
    await deleteMediaFile(existing.storagePath);
  }

  return mapRow(data);
}

export async function deactivateStaff(id: string): Promise<void> {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("staff_members")
    .update({ status: "inactive" })
    .eq("id", id);
  if (error) throw error;
}

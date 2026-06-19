import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { slugify } from "@/lib/admin/slug";
import type { ContentStatus, ServiceCategory } from "@/lib/supabase/types";
import type { Database } from "@/lib/supabase/types";

export interface ServiceAdminRow {
  id: string;
  category: ServiceCategory;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  priceInr: number;
  durationMinutes: number;
  imageUrl: string;
  benefits: string[];
  isFeatured: boolean;
  status: ContentStatus;
  sortOrder: number;
  updatedAt: string;
}

export interface ListServicesParams {
  search?: string;
  category?: ServiceCategory | "all";
  status?: ContentStatus | "all";
  page?: number;
  pageSize?: number;
}

function mapRow(row: {
  id: string;
  category: ServiceCategory;
  slug: string;
  name: string;
  short_description: string;
  description: string;
  price_inr: number;
  duration_minutes: number;
  image_url: string;
  benefits: string[];
  is_featured: boolean;
  status: ContentStatus;
  sort_order: number;
  updated_at: string;
}): ServiceAdminRow {
  return {
    id: row.id,
    category: row.category,
    slug: row.slug,
    name: row.name,
    shortDescription: row.short_description,
    description: row.description,
    priceInr: row.price_inr,
    durationMinutes: row.duration_minutes,
    imageUrl: row.image_url,
    benefits: row.benefits ?? [],
    isFeatured: row.is_featured,
    status: row.status,
    sortOrder: row.sort_order,
    updatedAt: row.updated_at,
  };
}

export async function listServicesAdmin(params: ListServicesParams = {}) {
  const { search, category = "all", status = "all", page = 1, pageSize = 20 } = params;
  const supabase = createAdminClient();

  let query = supabase
    .from("services")
    .select("*", { count: "exact" })
    .order("updated_at", { ascending: false });

  if (category !== "all") query = query.eq("category", category);
  if (status !== "all") query = query.eq("status", status);
  if (search?.trim()) {
    query = query.or(
      `name.ilike.%${search.trim()}%,slug.ilike.%${search.trim()}%`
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

export async function getServiceById(id: string): Promise<ServiceAdminRow | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase.from("services").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? mapRow(data) : null;
}

export interface ServiceInput {
  category: ServiceCategory;
  slug?: string;
  name: string;
  shortDescription: string;
  description: string;
  priceInr: number;
  durationMinutes: number;
  imageUrl: string;
  benefits?: string[];
  isFeatured?: boolean;
  status?: ContentStatus;
}

export async function createService(input: ServiceInput): Promise<ServiceAdminRow> {
  const supabase = createAdminClient();
  const slug = input.slug?.trim() || slugify(input.name);

  const { data: maxSort } = await supabase
    .from("services")
    .select("sort_order")
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { data, error } = await supabase
    .from("services")
    .insert({
      category: input.category,
      slug,
      name: input.name,
      short_description: input.shortDescription,
      description: input.description,
      price_inr: input.priceInr,
      duration_minutes: input.durationMinutes,
      image_url: input.imageUrl,
      benefits: input.benefits ?? [],
      is_featured: input.isFeatured ?? false,
      status: input.status ?? "active",
      sort_order: (maxSort?.sort_order ?? 0) + 1,
    })
    .select("*")
    .single();

  if (error) throw error;
  return mapRow(data);
}

export async function updateService(
  id: string,
  input: Partial<ServiceInput>
): Promise<ServiceAdminRow> {
  const supabase = createAdminClient();
  const patch: Database["public"]["Tables"]["services"]["Update"] = {};

  if (input.category !== undefined) patch.category = input.category;
  if (input.slug !== undefined) patch.slug = input.slug;
  if (input.name !== undefined) patch.name = input.name;
  if (input.shortDescription !== undefined) patch.short_description = input.shortDescription;
  if (input.description !== undefined) patch.description = input.description;
  if (input.priceInr !== undefined) patch.price_inr = input.priceInr;
  if (input.durationMinutes !== undefined) patch.duration_minutes = input.durationMinutes;
  if (input.imageUrl !== undefined) patch.image_url = input.imageUrl;
  if (input.benefits !== undefined) patch.benefits = input.benefits;
  if (input.isFeatured !== undefined) patch.is_featured = input.isFeatured;
  if (input.status !== undefined) patch.status = input.status;

  const { data, error } = await supabase
    .from("services")
    .update(patch)
    .eq("id", id)
    .select("*")
    .single();

  if (error) throw error;
  return mapRow(data);
}

export async function deactivateService(id: string): Promise<void> {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("services")
    .update({ status: "inactive" })
    .eq("id", id);
  if (error) throw error;
}

export async function listServiceCategories() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("service_categories")
    .select("slug, name")
    .order("sort_order");
  if (error) throw error;
  return data ?? [];
}

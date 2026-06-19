import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { deleteMediaFile } from "@/lib/admin/storage";
import type { ContentStatus, GalleryCategory } from "@/lib/supabase/types";
import type { Database } from "@/lib/supabase/types";

export interface GalleryAdminRow {
  id: string;
  title: string;
  description: string | null;
  category: GalleryCategory;
  imageUrl: string;
  storagePath: string | null;
  isFeatured: boolean;
  sortOrder: number;
  status: ContentStatus;
  createdAt: string;
}

export interface ListGalleryParams {
  search?: string;
  category?: GalleryCategory | "all";
  featured?: "all" | "yes" | "no";
  status?: ContentStatus | "all";
  page?: number;
  pageSize?: number;
}

function mapRow(row: {
  id: string;
  title: string;
  description: string | null;
  category: GalleryCategory;
  image_url: string;
  storage_path: string | null;
  is_featured: boolean;
  sort_order: number;
  status: ContentStatus;
  created_at: string;
}): GalleryAdminRow {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    imageUrl: row.image_url,
    storagePath: row.storage_path,
    isFeatured: row.is_featured,
    sortOrder: row.sort_order,
    status: row.status,
    createdAt: row.created_at,
  };
}

export async function listGalleryAdmin(params: ListGalleryParams = {}) {
  const {
    search,
    category = "all",
    featured = "all",
    status = "all",
    page = 1,
    pageSize = 24,
  } = params;
  const supabase = createAdminClient();

  let query = supabase
    .from("gallery_images")
    .select("*", { count: "exact" })
    .order("sort_order")
    .order("created_at", { ascending: false });

  if (category !== "all") query = query.eq("category", category);
  if (status !== "all") query = query.eq("status", status);
  if (featured === "yes") query = query.eq("is_featured", true);
  if (featured === "no") query = query.eq("is_featured", false);
  if (search?.trim()) {
    query = query.or(`title.ilike.%${search.trim()}%,description.ilike.%${search.trim()}%`);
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

export async function getGalleryById(id: string): Promise<GalleryAdminRow | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("gallery_images")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data ? mapRow(data) : null;
}

export interface GalleryInput {
  title: string;
  description?: string | null;
  category: GalleryCategory;
  imageUrl: string;
  storagePath?: string | null;
  isFeatured?: boolean;
  sortOrder?: number;
  status?: ContentStatus;
}

export async function createGalleryImage(input: GalleryInput): Promise<GalleryAdminRow> {
  const supabase = createAdminClient();

  const { data: maxSort } = await supabase
    .from("gallery_images")
    .select("sort_order")
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { data, error } = await supabase
    .from("gallery_images")
    .insert({
      title: input.title,
      description: input.description ?? null,
      category: input.category,
      image_url: input.imageUrl,
      storage_path: input.storagePath ?? null,
      is_featured: input.isFeatured ?? false,
      sort_order: input.sortOrder ?? (maxSort?.sort_order ?? 0) + 1,
      status: input.status ?? "active",
    })
    .select("*")
    .single();

  if (error) throw error;
  return mapRow(data);
}

export async function updateGalleryImage(
  id: string,
  input: Partial<GalleryInput>
): Promise<GalleryAdminRow> {
  const supabase = createAdminClient();
  const existing = await getGalleryById(id);

  const patch: Database["public"]["Tables"]["gallery_images"]["Update"] = {};
  if (input.title !== undefined) patch.title = input.title;
  if (input.description !== undefined) patch.description = input.description;
  if (input.category !== undefined) patch.category = input.category;
  if (input.imageUrl !== undefined) patch.image_url = input.imageUrl;
  if (input.storagePath !== undefined) patch.storage_path = input.storagePath;
  if (input.isFeatured !== undefined) patch.is_featured = input.isFeatured;
  if (input.sortOrder !== undefined) patch.sort_order = input.sortOrder;
  if (input.status !== undefined) patch.status = input.status;

  const { data, error } = await supabase
    .from("gallery_images")
    .update(patch)
    .eq("id", id)
    .select("*")
    .single();

  if (error) throw error;

  if (
    input.imageUrl &&
    existing?.storagePath &&
    input.storagePath !== existing.storagePath
  ) {
    await deleteMediaFile(existing.storagePath);
  }

  return mapRow(data);
}

export async function deactivateGalleryImage(id: string): Promise<void> {
  const supabase = createAdminClient();
  const { error } = await supabase
    .from("gallery_images")
    .update({ status: "inactive" })
    .eq("id", id);
  if (error) throw error;
}

/** Permanently delete a gallery image and its storage file. */
export async function deleteGalleryImage(id: string): Promise<void> {
  const existing = await getGalleryById(id);
  if (!existing) return;

  const supabase = createAdminClient();
  const { error } = await supabase.from("gallery_images").delete().eq("id", id);
  if (error) throw error;

  await deleteMediaFile(existing.storagePath);
}

export async function reorderGalleryImage(
  id: string,
  direction: "up" | "down"
): Promise<void> {
  const supabase = createAdminClient();
  const current = await getGalleryById(id);
  if (!current) return;

  const { data: neighbors } = await supabase
    .from("gallery_images")
    .select("id, sort_order")
    .eq("status", "active")
    .order("sort_order");

  const list = neighbors ?? [];
  const idx = list.findIndex((n) => n.id === id);
  if (idx === -1) return;

  const swapIdx = direction === "up" ? idx - 1 : idx + 1;
  if (swapIdx < 0 || swapIdx >= list.length) return;

  const a = list[idx];
  const b = list[swapIdx];

  await supabase.from("gallery_images").update({ sort_order: b.sort_order }).eq("id", a.id);
  await supabase.from("gallery_images").update({ sort_order: a.sort_order }).eq("id", b.id);
}

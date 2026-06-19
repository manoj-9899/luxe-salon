import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminApi } from "@/lib/auth/rbac";
import {
  deleteGalleryImage,
  reorderGalleryImage,
  updateGalleryImage,
} from "@/lib/admin/gallery-cms";
import { ApiError } from "@/lib/api/errors";
import { jsonFromUnknownError, jsonSuccess } from "@/lib/api/response";

import { imageUrlSchema } from "@/lib/validations/appointments";

const patchSchema = z.object({
  title: z.string().min(2).max(200).optional(),
  description: z.string().max(2000).optional().nullable(),
  category: z.enum(["hair", "bridal", "makeup", "nails", "transformations"]).optional(),
  imageUrl: imageUrlSchema.optional(),
  storagePath: z.string().nullable().optional(),
  isFeatured: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
  status: z.enum(["active", "inactive"]).optional(),
  reorder: z.enum(["up", "down"]).optional(),
});

function revalidateGallery(category: string) {
  revalidatePath("/");
  revalidatePath("/gallery");
  revalidatePath(`/gallery/${category}`);
  revalidatePath("/sitemap.xml");
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminApi();
    const { id } = await params;
    const body = await request.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      throw new ApiError("Invalid request", { status: 400, code: "VALIDATION_ERROR" });
    }

    if (parsed.data.reorder) {
      await reorderGalleryImage(id, parsed.data.reorder);
      revalidateGallery("hair");
      return jsonSuccess({ ok: true });
    }

    const { reorder, ...rest } = parsed.data;
    const item = await updateGalleryImage(id, rest);

    revalidateGallery(item.category);
    return jsonSuccess({ ok: true });
  } catch (error) {
    return jsonFromUnknownError(error);
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminApi();
    const { id } = await params;
    const { getGalleryById } = await import("@/lib/admin/gallery-cms");
    const existing = await getGalleryById(id);
    await deleteGalleryImage(id);
    if (existing) revalidateGallery(existing.category);
    return jsonSuccess({ ok: true });
  } catch (error) {
    return jsonFromUnknownError(error);
  }
}

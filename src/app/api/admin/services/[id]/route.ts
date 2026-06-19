import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminApi } from "@/lib/auth/rbac";
import { deactivateService, updateService } from "@/lib/admin/services-cms";
import { ApiError } from "@/lib/api/errors";
import { jsonFromUnknownError, jsonSuccess } from "@/lib/api/response";

import { imageUrlSchema } from "@/lib/validations/appointments";

const patchSchema = z.object({
  category: z.enum(["hair", "bridal", "makeup", "nails", "skin", "spa"]).optional(),
  slug: z.string().min(1).max(80).optional(),
  name: z.string().min(2).max(120).optional(),
  shortDescription: z.string().min(10).max(300).optional(),
  description: z.string().min(20).max(5000).optional(),
  priceInr: z.number().int().min(0).optional(),
  durationMinutes: z.number().int().min(15).max(480).optional(),
  imageUrl: imageUrlSchema.optional(),
  benefits: z.array(z.string()).optional(),
  isFeatured: z.boolean().optional(),
  status: z.enum(["active", "inactive"]).optional(),
});

function revalidateServicePaths(category: string, slug: string) {
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath(`/services/${category}`);
  revalidatePath(`/services/${category}/${slug}`);
  revalidatePath("/book-appointment");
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

    const service = await updateService(id, parsed.data);
    revalidateServicePaths(service.category, service.slug);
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
    const { getServiceById } = await import("@/lib/admin/services-cms");
    const existing = await getServiceById(id);
    await deactivateService(id);
    if (existing) revalidateServicePaths(existing.category, existing.slug);
    return jsonSuccess({ ok: true });
  } catch (error) {
    return jsonFromUnknownError(error);
  }
}

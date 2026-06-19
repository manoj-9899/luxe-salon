import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminApi } from "@/lib/auth/rbac";
import { createGalleryImage } from "@/lib/admin/gallery-cms";
import { ApiError } from "@/lib/api/errors";
import { jsonFromUnknownError, jsonSuccess } from "@/lib/api/response";

import { imageUrlSchema } from "@/lib/validations/appointments";

const schema = z.object({
  title: z.string().min(2).max(200),
  description: z.string().max(2000).optional().nullable(),
  category: z.enum(["hair", "bridal", "makeup", "nails", "transformations"]),
  imageUrl: imageUrlSchema,
  storagePath: z.string().nullable().optional(),
  isFeatured: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
  status: z.enum(["active", "inactive"]).optional(),
});

export async function POST(request: Request) {
  try {
    await requireAdminApi();
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      throw new ApiError("Invalid request", { status: 400, code: "VALIDATION_ERROR" });
    }

    const item = await createGalleryImage({
      title: parsed.data.title,
      description: parsed.data.description,
      category: parsed.data.category,
      imageUrl: parsed.data.imageUrl,
      storagePath: parsed.data.storagePath,
      isFeatured: parsed.data.isFeatured,
      sortOrder: parsed.data.sortOrder,
      status: parsed.data.status,
    });

    revalidatePath("/");
    revalidatePath("/gallery");
    revalidatePath(`/gallery/${item.category}`);
    revalidatePath("/sitemap.xml");

    return jsonSuccess({ id: item.id });
  } catch (error) {
    return jsonFromUnknownError(error);
  }
}

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminApi } from "@/lib/auth/rbac";
import { createService } from "@/lib/admin/services-cms";
import { ApiError } from "@/lib/api/errors";
import { jsonFromUnknownError, jsonSuccess } from "@/lib/api/response";

import { imageUrlSchema } from "@/lib/validations/appointments";

const schema = z.object({
  category: z.enum(["hair", "bridal", "makeup", "nails", "skin", "spa"]),
  slug: z.string().max(80).optional(),
  name: z.string().min(2).max(120),
  shortDescription: z.string().min(10).max(300),
  description: z.string().min(20).max(5000),
  priceInr: z.number().int().min(0),
  durationMinutes: z.number().int().min(15).max(480),
  imageUrl: imageUrlSchema,
  benefits: z.array(z.string()).optional(),
  isFeatured: z.boolean().optional(),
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

    const service = await createService(parsed.data);
    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath(`/services/${service.category}`);
    revalidatePath("/book-appointment");
    revalidatePath("/sitemap.xml");

    return jsonSuccess({ id: service.id });
  } catch (error) {
    return jsonFromUnknownError(error);
  }
}

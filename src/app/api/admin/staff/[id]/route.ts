import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminApi } from "@/lib/auth/rbac";
import { deactivateStaff, getStaffById, updateStaff } from "@/lib/admin/staff-cms";
import { ApiError } from "@/lib/api/errors";
import { jsonFromUnknownError, jsonSuccess } from "@/lib/api/response";
import { imageUrlSchema } from "@/lib/validations/appointments";

const patchSchema = z.object({
  slug: z.string().min(1).max(80).optional(),
  fullName: z.string().min(2).max(120).optional(),
  photoUrl: imageUrlSchema.optional(),
  storagePath: z.string().nullable().optional(),
  role: z
    .enum([
      "senior_stylist",
      "hair_stylist",
      "makeup_artist",
      "bridal_specialist",
      "nail_technician",
      "salon_manager",
    ])
    .optional(),
  experienceYears: z.number().int().min(0).max(50).optional(),
  bio: z.string().max(5000).optional(),
  specializations: z.array(z.string()).optional(),
  instagramUrl: z.string().url().nullable().optional(),
  isFeatured: z.boolean().optional(),
  status: z.enum(["active", "inactive"]).optional(),
});

function revalidateStaffPaths() {
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/bridal");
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

    await updateStaff(id, parsed.data);
    revalidateStaffPaths();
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
    const existing = await getStaffById(id);
    if (existing?.status === "inactive") {
      return jsonSuccess({ ok: true });
    }
    await deactivateStaff(id);
    revalidateStaffPaths();
    return jsonSuccess({ ok: true });
  } catch (error) {
    return jsonFromUnknownError(error);
  }
}

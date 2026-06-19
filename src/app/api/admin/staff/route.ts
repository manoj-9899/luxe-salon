import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminApi } from "@/lib/auth/rbac";
import { createStaff } from "@/lib/admin/staff-cms";
import { ApiError } from "@/lib/api/errors";
import { jsonFromUnknownError, jsonSuccess } from "@/lib/api/response";
import { imageUrlSchema } from "@/lib/validations/appointments";

const schema = z.object({
  slug: z.string().max(80).optional(),
  fullName: z.string().min(2).max(120),
  photoUrl: imageUrlSchema,
  storagePath: z.string().nullable().optional(),
  role: z.enum([
    "senior_stylist",
    "hair_stylist",
    "makeup_artist",
    "bridal_specialist",
    "nail_technician",
    "salon_manager",
  ]),
  experienceYears: z.number().int().min(0).max(50),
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

export async function POST(request: Request) {
  try {
    await requireAdminApi();
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      throw new ApiError("Invalid request", { status: 400, code: "VALIDATION_ERROR" });
    }

    const staff = await createStaff(parsed.data);
    revalidateStaffPaths();
    return jsonSuccess({ id: staff.id });
  } catch (error) {
    return jsonFromUnknownError(error);
  }
}

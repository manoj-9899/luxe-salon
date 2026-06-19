import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdminApi } from "@/lib/auth/rbac";
import { updateBusinessSettings } from "@/lib/admin/settings-cms";
import { ApiError } from "@/lib/api/errors";
import { jsonFromUnknownError, jsonSuccess } from "@/lib/api/response";

const dayHoursSchema = z.object({
  open: z.string(),
  close: z.string(),
  closed: z.boolean(),
});

const weekHoursSchema = z.object({
  monday: dayHoursSchema,
  tuesday: dayHoursSchema,
  wednesday: dayHoursSchema,
  thursday: dayHoursSchema,
  friday: dayHoursSchema,
  saturday: dayHoursSchema,
  sunday: dayHoursSchema,
});

const schema = z.object({
  salonName: z.string().min(2).max(200),
  tagline: z.string().min(2).max(300),
  phone: z.string().min(8).max(20),
  email: z.string().email(),
  addressStreet: z.string().min(2).max(200),
  addressCity: z.string().min(2).max(100),
  addressState: z.string().min(2).max(100),
  addressPin: z.string().min(4).max(10),
  addressCountry: z.string().min(2).max(100),
  googleMapsUrl: z.string().url().nullable().optional(),
  hours: weekHoursSchema,
  socialInstagram: z.string().url().nullable().optional(),
  socialFacebook: z.string().url().nullable().optional(),
  socialWhatsapp: z.string().nullable().optional(),
  socialYoutube: z.string().url().nullable().optional(),
  heroTitle: z.string().min(2).max(300),
  heroSubtitle: z.string().min(10).max(1000),
  heroCtaText: z.string().min(2).max(80),
  contactEmail: z.string().email(),
  bookingEmail: z.string().email(),
  whatsappNumber: z.string().min(8).max(20),
});

export async function PATCH(request: Request) {
  try {
    await requireAdminApi();
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      throw new ApiError("Invalid request", { status: 400, code: "VALIDATION_ERROR" });
    }

    const data = parsed.data;
    await updateBusinessSettings({
      ...data,
      googleMapsUrl: data.googleMapsUrl ?? null,
      socialInstagram: data.socialInstagram ?? null,
      socialFacebook: data.socialFacebook ?? null,
      socialWhatsapp: data.socialWhatsapp ?? null,
      socialYoutube: data.socialYoutube ?? null,
    });
    revalidatePath("/");
    revalidatePath("/contact");
    return jsonSuccess({ ok: true });
  } catch (error) {
    return jsonFromUnknownError(error);
  }
}

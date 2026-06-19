import { z } from "zod";
import { requireAdminApi } from "@/lib/auth/rbac";
import { updateLeadStatus, type LeadType } from "@/lib/admin/leads";
import { ApiError } from "@/lib/api/errors";
import { jsonFromUnknownError, jsonSuccess } from "@/lib/api/response";

const schema = z.object({
  type: z.enum(["appointments", "contact", "bridal", "service"]),
  id: z.string().uuid(),
  status: z.enum([
    "pending",
    "reviewed",
    "contacted",
    "confirmed",
    "cancelled",
    "completed",
  ]),
});

export async function PATCH(request: Request) {
  try {
    await requireAdminApi();
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      throw new ApiError("Invalid request", { status: 400, code: "VALIDATION_ERROR" });
    }

    await updateLeadStatus(
      parsed.data.type as LeadType,
      parsed.data.id,
      parsed.data.status
    );

    return jsonSuccess({ ok: true });
  } catch (error) {
    return jsonFromUnknownError(error);
  }
}

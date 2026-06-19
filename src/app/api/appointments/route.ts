import { handleApiPost } from "@/lib/api/handler";
import { ApiError } from "@/lib/api/errors";
import { notifyLeadSubmission } from "@/lib/email/notify";
import { appointmentSchema } from "@/lib/validations/appointments";
import { resolveActiveServiceBySlug } from "@/lib/content/services";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  return handleApiPost({
    request,
    schema: appointmentSchema,
    handler: async (data, meta) => {
      const service = await resolveActiveServiceBySlug(data.serviceSlug);

      if (!service) {
        throw new ApiError("Selected service is no longer available", {
          status: 400,
          code: "INVALID_SERVICE",
        });
      }

      const supabase = createAdminClient();

      const { data: row, error } = await supabase
        .from("appointments")
        .insert({
          service_slug: service.slug,
          service_name: service.name,
          service_category: service.category,
          service_price_inr: service.price,
          duration_minutes: service.duration,
          preferred_date: data.preferredDate,
          preferred_time: data.preferredTime,
          customer_name: data.customerName,
          customer_phone: data.customerPhone,
          customer_email: data.customerEmail ?? null,
          notes: data.notes ?? null,
          client_ip: meta.clientIp !== "unknown" ? meta.clientIp : null,
          user_agent: meta.userAgent,
        })
        .select("id, created_at, status")
        .single();

      if (error) {
        console.error("[appointments] insert failed:", error);
        throw new ApiError("Failed to save appointment request", {
          status: 500,
          code: "DATABASE_ERROR",
        });
      }

      void notifyLeadSubmission({
        type: "appointment",
        referenceId: row.id,
        data: { ...data, serviceName: service.name },
      }).catch((err) => console.error("[email] notify failed:", err));

      return {
        id: row.id,
        status: row.status,
        createdAt: row.created_at,
        service: {
          slug: service.slug,
          name: service.name,
        },
        preferredDate: data.preferredDate,
        preferredTime: data.preferredTime,
      };
    },
  });
}

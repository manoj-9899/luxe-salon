import { handleApiPost } from "@/lib/api/handler";
import { serviceInquirySchema } from "@/lib/validations/service-inquiry";
import { resolveActiveServiceBySlug } from "@/lib/content/services";
import { createAdminClient } from "@/lib/supabase/admin";
import { ApiError } from "@/lib/api/errors";
import { notifyLeadSubmission } from "@/lib/email/notify";

export async function POST(request: Request) {
  return handleApiPost({
    request,
    schema: serviceInquirySchema,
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
        .from("service_inquiries")
        .insert({
          service_slug: service.slug,
          service_name: service.name,
          service_category: service.category,
          name: data.name,
          phone: data.phone,
          email: data.email ?? null,
          preferred_date: data.preferredDate ?? null,
          message: data.message,
          client_ip: meta.clientIp !== "unknown" ? meta.clientIp : null,
          user_agent: meta.userAgent,
        })
        .select("id, created_at, status")
        .single();

      if (error) {
        console.error("[service-inquiries] insert failed:", error);
        throw new ApiError("Failed to submit service inquiry", {
          status: 500,
          code: "DATABASE_ERROR",
        });
      }

      void notifyLeadSubmission({
        type: "service",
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
      };
    },
  });
}

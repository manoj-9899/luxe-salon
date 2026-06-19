import { handleApiPost } from "@/lib/api/handler";
import { bridalInquirySchema } from "@/lib/validations/bridal";
import { createAdminClient } from "@/lib/supabase/admin";
import { ApiError } from "@/lib/api/errors";
import { notifyLeadSubmission } from "@/lib/email/notify";

export async function POST(request: Request) {
  return handleApiPost({
    request,
    schema: bridalInquirySchema,
    handler: async (data, meta) => {
      const supabase = createAdminClient();

      const { data: row, error } = await supabase
        .from("bridal_inquiries")
        .insert({
          name: data.name,
          phone: data.phone,
          email: data.email ?? null,
          wedding_date: data.weddingDate,
          package_interest: data.packageInterest,
          event_type: data.eventType,
          message: data.message ?? null,
          client_ip: meta.clientIp !== "unknown" ? meta.clientIp : null,
          user_agent: meta.userAgent,
        })
        .select("id, created_at, status")
        .single();

      if (error) {
        console.error("[bridal-inquiries] insert failed:", error);
        throw new ApiError("Failed to submit bridal inquiry", {
          status: 500,
          code: "DATABASE_ERROR",
        });
      }

      void notifyLeadSubmission({
        type: "bridal",
        referenceId: row.id,
        data,
      }).catch((err) => console.error("[email] notify failed:", err));

      return {
        id: row.id,
        status: row.status,
        createdAt: row.created_at,
      };
    },
  });
}

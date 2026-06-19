import { handleApiPost } from "@/lib/api/handler";
import { contactSchema } from "@/lib/validations/contact";
import { createAdminClient } from "@/lib/supabase/admin";
import { ApiError } from "@/lib/api/errors";
import { notifyLeadSubmission } from "@/lib/email/notify";

export async function POST(request: Request) {
  return handleApiPost({
    request,
    schema: contactSchema,
    handler: async (data, meta) => {
      const supabase = createAdminClient();

      const { data: row, error } = await supabase
        .from("contact_submissions")
        .insert({
          name: data.name,
          phone: data.phone,
          email: data.email ?? null,
          service_interest: data.serviceInterest,
          message: data.message ?? null,
          client_ip: meta.clientIp !== "unknown" ? meta.clientIp : null,
          user_agent: meta.userAgent,
        })
        .select("id, created_at, status")
        .single();

      if (error) {
        console.error("[contact] insert failed:", error);
        throw new ApiError("Failed to send your message", {
          status: 500,
          code: "DATABASE_ERROR",
        });
      }

      void notifyLeadSubmission({
        type: "contact",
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

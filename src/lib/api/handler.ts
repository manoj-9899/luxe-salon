import { ZodType } from "zod";
import { ApiError, validationErrorFromZod } from "@/lib/api/errors";
import { jsonFromUnknownError, jsonSuccess } from "@/lib/api/response";
import {
  assertRateLimit,
  getClientIp,
  getRequestMetadata,
} from "@/lib/api/rate-limit";
import { isSupabaseConfigured } from "@/lib/supabase/admin";

const MAX_BODY_BYTES = 16_384;

export async function parseJsonBody(request: Request): Promise<unknown> {
  const contentType = request.headers.get("content-type") ?? "";

  if (!contentType.includes("application/json")) {
    throw new ApiError("Content-Type must be application/json", {
      status: 415,
      code: "UNSUPPORTED_MEDIA_TYPE",
    });
  }

  const raw = await request.text();

  if (raw.length > MAX_BODY_BYTES) {
    throw new ApiError("Request body is too large", {
      status: 413,
      code: "PAYLOAD_TOO_LARGE",
    });
  }

  try {
    return JSON.parse(raw) as unknown;
  } catch {
    throw new ApiError("Invalid JSON body", {
      status: 400,
      code: "INVALID_JSON",
    });
  }
}

export function assertSupabaseReady(): void {
  if (!isSupabaseConfigured()) {
    throw new ApiError(
      "Booking service is temporarily unavailable. Please try WhatsApp or call us directly.",
      { status: 503, code: "SERVICE_UNAVAILABLE" }
    );
  }
}

export async function handleApiPost<TSchema extends ZodType, TResult>({
  request,
  schema,
  handler,
}: {
  request: Request;
  schema: TSchema;
  handler: (
    data: TSchema["_output"],
    meta: ReturnType<typeof getRequestMetadata>
  ) => Promise<TResult>;
}) {
  try {
    await assertRateLimit(getClientIp(request));
    assertSupabaseReady();

    const body = await parseJsonBody(request);
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      throw validationErrorFromZod(parsed.error);
    }

    const meta = getRequestMetadata(request);
    const payload = parsed.data as Record<string, unknown>;

    if (typeof payload.website === "string" && payload.website.length > 0) {
      throw new ApiError("Invalid submission", {
        status: 400,
        code: "SPAM_DETECTED",
      });
    }

    const result = await handler(parsed.data, meta);

    return jsonSuccess(result, 201);
  } catch (error) {
    return jsonFromUnknownError(error);
  }
}

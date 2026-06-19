import { ApiError } from "@/lib/api/errors";
import { createAdminClient, isSupabaseConfigured } from "@/lib/supabase/admin";

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const memoryStore = new Map<string, RateLimitEntry>();

const MAX_REQUESTS = Number(process.env.API_RATE_LIMIT_MAX ?? 10);
const WINDOW_MS = Number(process.env.API_RATE_LIMIT_WINDOW_MS ?? 60_000);
const WINDOW_SECONDS = Math.max(1, Math.floor(WINDOW_MS / 1000));

function assertInMemoryRateLimit(identifier: string, max: number, windowMs: number): void {
  const now = Date.now();
  const entry = memoryStore.get(identifier);

  if (!entry || now > entry.resetAt) {
    memoryStore.set(identifier, { count: 1, resetAt: now + windowMs });
    return;
  }

  if (entry.count >= max) {
    throw new ApiError("Too many requests. Please wait a moment and try again.", {
      status: 429,
      code: "RATE_LIMITED",
    });
  }

  entry.count += 1;
}

export async function assertRateLimit(
  identifier: string,
  options?: { max?: number; windowMs?: number }
): Promise<void> {
  const max = options?.max ?? MAX_REQUESTS;
  const windowMs = options?.windowMs ?? WINDOW_MS;
  const windowSeconds = Math.max(1, Math.floor(windowMs / 1000));

  if (!isSupabaseConfigured()) {
    if (process.env.NODE_ENV === "production") {
      console.warn("[rate-limit] Supabase not configured; using in-memory fallback");
    }
    assertInMemoryRateLimit(identifier, max, windowMs);
    return;
  }

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase.rpc("check_api_rate_limit", {
      p_identifier: identifier,
      p_max_requests: max,
      p_window_seconds: windowSeconds,
    });

    if (error) {
      console.error("[rate-limit] RPC failed:", error.message);
      assertInMemoryRateLimit(identifier, max, windowMs);
      return;
    }

    if (data === false) {
      throw new ApiError("Too many requests. Please wait a moment and try again.", {
        status: 429,
        code: "RATE_LIMITED",
      });
    }
  } catch (error) {
    if (error instanceof ApiError) throw error;
    console.error("[rate-limit] Unexpected error:", error);
    assertInMemoryRateLimit(identifier, max, windowMs);
  }
}

export function getClientIp(request: Request): string {
  if (process.env.VERCEL === "1") {
    const vercelIp = request.headers.get("x-vercel-forwarded-for");
    if (vercelIp) return vercelIp.split(",")[0]?.trim() ?? "unknown";
  }

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() ?? "unknown";
  }

  return request.headers.get("x-real-ip") ?? "unknown";
}

export function getRequestMetadata(request: Request) {
  return {
    clientIp: getClientIp(request),
    userAgent: request.headers.get("user-agent")?.slice(0, 512) ?? null,
  };
}

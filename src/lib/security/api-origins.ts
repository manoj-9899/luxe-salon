import type { NextRequest } from "next/server";

function parseConfiguredOrigins(): string[] {
  return (
    process.env.ALLOWED_ORIGINS?.split(",")
      .map((o) => o.trim())
      .filter(Boolean) ?? []
  );
}

/** Origins permitted to call /api/* — explicit list, or derived in production. */
export function getAllowedApiOrigins(request: NextRequest): string[] {
  const configured = parseConfiguredOrigins();
  if (configured.length > 0) return configured;

  if (process.env.NODE_ENV !== "production") return [];

  const derived = new Set<string>();
  derived.add(request.nextUrl.origin);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (siteUrl) {
    try {
      derived.add(new URL(siteUrl).origin);
    } catch {
      /* ignore invalid NEXT_PUBLIC_SITE_URL */
    }
  }

  return [...derived];
}

export function isApiOriginAllowed(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  const allowed = getAllowedApiOrigins(request);

  if (process.env.NODE_ENV === "production") {
    return allowed.includes(origin);
  }

  if (allowed.length === 0) {
    return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  }

  return allowed.includes(origin);
}

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isApiOriginAllowed } from "@/lib/security/api-origins";
import { updateSupabaseSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  const response = await updateSupabaseSession(request);

  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()"
  );
  response.headers.set(
    "Strict-Transport-Security",
    "max-age=63072000; includeSubDomains; preload"
  );

  if (request.nextUrl.pathname.startsWith("/api/") && !isApiOriginAllowed(request)) {
    return NextResponse.json(
      { success: false, error: { code: "FORBIDDEN", message: "Origin not allowed" } },
      { status: 403 }
    );
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon|opengraph-image|og).*)"],
};

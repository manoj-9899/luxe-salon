import "server-only";
import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api/errors";
import { isAuthConfigured, getSiteUrl } from "@/lib/auth/config";
import { getAuthContext, getSession, hasRole } from "@/lib/auth/session";
import type { AuthContext } from "@/lib/auth/types";
import type { AppRole } from "@/lib/supabase/types";

export type { AppRole };

function loginPath(next?: string): string {
  const base = "/auth/login";
  if (!next) return base;
  return `${base}?next=${encodeURIComponent(next)}`;
}

export async function requireRole(
  ...roles: AppRole[]
): Promise<AuthContext> {
  if (!isAuthConfigured()) {
    redirect("/auth/login");
  }

  const ctx = await getAuthContext();
  if (!ctx || !hasRole(ctx.profile, ...roles)) {
    redirect(loginPath());
  }

  return ctx;
}

export async function requireRoleForPath(
  roles: AppRole[],
  nextPath: string
): Promise<AuthContext> {
  if (!isAuthConfigured()) {
    redirect(loginPath(nextPath));
  }

  const ctx = await getAuthContext();
  if (!ctx || !hasRole(ctx.profile, ...roles)) {
    redirect(loginPath(nextPath));
  }

  return ctx;
}

export async function requireRoleApi(...roles: AppRole[]): Promise<AuthContext> {
  if (!isAuthConfigured()) {
    throw new ApiError("Authentication is not configured", {
      status: 503,
      code: "AUTH_NOT_CONFIGURED",
    });
  }

  const ctx = await getAuthContext();
  if (!ctx) {
    throw new ApiError("Unauthorized", { status: 401, code: "UNAUTHORIZED" });
  }

  if (!hasRole(ctx.profile, ...roles)) {
    throw new ApiError("Forbidden", { status: 403, code: "FORBIDDEN" });
  }

  return ctx;
}

/** Redirect authenticated users away from login (e.g. admin → /admin). */
export async function redirectIfAuthenticatedRole(
  role: AppRole,
  destination: string
): Promise<void> {
  const { profile } = await getSession();
  if (hasRole(profile, role)) {
    redirect(destination);
  }
}

export function roleHomePath(role: AppRole): string {
  switch (role) {
    case "admin":
      return "/admin";
    case "staff":
      return "/staff";
    case "customer":
      return "/account";
    default:
      return "/";
  }
}

export async function requireAdminApi(): Promise<AuthContext> {
  return requireRoleApi("admin");
}

export function authCallbackUrl(next?: string): string {
  const site = getSiteUrl();
  const path = next ? `/auth/callback?next=${encodeURIComponent(next)}` : "/auth/callback";
  return `${site}${path}`;
}

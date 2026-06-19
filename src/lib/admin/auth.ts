import "server-only";
import { isAuthConfigured } from "@/lib/auth/config";
import { getSession, hasRole } from "@/lib/auth/session";

/**
 * @deprecated Use requireRoleApi('admin') from @/lib/auth/rbac in API routes.
 * Kept for incremental migration compatibility.
 */
export async function isAdminAuthenticated(): Promise<boolean> {
  if (!isAuthConfigured()) return false;
  const { profile } = await getSession();
  return hasRole(profile, "admin");
}

/** @deprecated Use isAuthConfigured from @/lib/auth/config */
export function isAdminConfigured(): boolean {
  return isAuthConfigured();
}

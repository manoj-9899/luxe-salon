import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { siteConfig } from "@/data/site";
import { isAuthConfigured } from "@/lib/auth/config";
import { getAuthContext } from "@/lib/auth/session";
import { roleHomePath } from "@/lib/auth/rbac";
import { safeRedirectPath } from "@/lib/auth/safe-redirect";
import { redirect } from "next/navigation";
import { AuthLoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default async function AuthLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next = "/admin" } = await searchParams;
  const safeNext = safeRedirectPath(next, "/admin");

  if (isAuthConfigured()) {
    const ctx = await getAuthContext();
    if (ctx) {
      redirect(safeNext.startsWith("/admin") ? "/admin" : roleHomePath(ctx.profile.role));
    }
  }

  const adminOnly = safeNext.startsWith("/admin");

  return (
    <div className="min-h-screen bg-ivory flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <p className="font-display text-2xl text-warm-900">{siteConfig.shortName}</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-warm-muted mt-2">
            Salon portal
          </p>
        </div>
        <div className="bg-white border border-warm-300/30 rounded-sm p-8 shadow-sm">
          {!isAuthConfigured() ? (
            <p className="text-sm text-warm-muted text-center">
              Auth is not configured. Set{" "}
              <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>
              , run migration{" "}
              <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">005_profiles_and_auth.sql</code>
              , then <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">npm run db:seed-admin</code>.
            </p>
          ) : (
            <Suspense fallback={<p className="text-sm text-warm-muted">Loading…</p>}>
              <AuthLoginForm
                allowedRoles={adminOnly ? ["admin"] : undefined}
              />
            </Suspense>
          )}
        </div>
        <p className="text-center mt-6">
          <Link href="/" className="text-xs text-warm-muted hover:text-gold-text transition-colors">
            ← Back to website
          </Link>
        </p>
      </div>
    </div>
  );
}

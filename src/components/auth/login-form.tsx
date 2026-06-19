"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createBrowserSupabaseClient } from "@/lib/supabase/browser";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getSiteUrl } from "@/lib/auth/config-client";
import { safeRedirectPath } from "@/lib/auth/safe-redirect";

type AuthMode = "password" | "magic";

export function AuthLoginForm({
  title = "Sign in",
  allowedRoles,
}: {
  title?: string;
  allowedRoles?: ("admin" | "staff" | "customer")[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeRedirectPath(searchParams.get("next"), "/admin");

  const [mode, setMode] = useState<AuthMode>("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const supabase = createBrowserSupabaseClient();
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError || !data.user) {
        setError(signInError?.message ?? "Sign in failed");
        return;
      }

      const { data: profileRow, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .single();

      if (profileError || !profileRow) {
        await supabase.auth.signOut();
        setError("Profile not found. Run migration 005 and seed an admin user.");
        return;
      }

      const profileRole = (profileRow as { role: "admin" | "staff" | "customer" }).role;

      if (allowedRoles && !allowedRoles.includes(profileRole)) {
        await supabase.auth.signOut();
        setError("You do not have access to this area.");
        return;
      }

      router.push(next);
      router.refresh();
    } catch {
      setError("Sign in failed");
    } finally {
      setLoading(false);
    }
  };

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const supabase = createBrowserSupabaseClient();
      const siteUrl = getSiteUrl();
      const redirectTo = `${siteUrl}/auth/callback?next=${encodeURIComponent(next)}`;

      const { error: otpError } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: { emailRedirectTo: redirectTo },
      });

      if (otpError) {
        setError(otpError.message);
        return;
      }

      setMessage("Check your email for a sign-in link.");
    } catch {
      setError("Could not send magic link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="font-display text-xl text-warm-900 mb-6">{title}</h1>

      <div className="flex gap-2 mb-6" role="tablist" aria-label="Sign in method">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "password"}
          onClick={() => setMode("password")}
          className={`text-xs uppercase tracking-wider px-4 min-h-11 inline-flex items-center rounded-sm border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 ${
            mode === "password"
              ? "bg-gold text-black border-gold"
              : "border-warm-300/40 text-warm-muted"
          }`}
        >
          Password
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "magic"}
          onClick={() => setMode("magic")}
          className={`text-xs uppercase tracking-wider px-4 min-h-11 inline-flex items-center rounded-sm border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 ${
            mode === "magic"
              ? "bg-gold text-black border-gold"
              : "border-warm-300/40 text-warm-muted"
          }`}
        >
          Magic link
        </button>
      </div>

      {error && (
        <p className="text-sm text-error bg-error/5 border border-error/30 rounded-sm px-4 py-3 mb-4" role="alert">
          {error}
        </p>
      )}
      {message && (
        <p className="text-sm text-success bg-success/5 border border-success/30 rounded-sm px-4 py-3 mb-4" role="status">
          {message}
        </p>
      )}

      <form onSubmit={mode === "password" ? handlePasswordLogin : handleMagicLink} className="space-y-5">
        <div>
          <Label htmlFor="auth-email">Email</Label>
          <Input
            id="auth-email"
            type="email"
            autoComplete="email"
            className="mt-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        {mode === "password" && (
          <div>
            <Label htmlFor="auth-password">Password</Label>
            <Input
              id="auth-password"
              type="password"
              autoComplete="current-password"
              className="mt-2"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        )}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading
            ? mode === "password"
              ? "Signing in…"
              : "Sending link…"
            : mode === "password"
              ? "Sign in"
              : "Email me a link"}
        </Button>
      </form>
    </div>
  );
}

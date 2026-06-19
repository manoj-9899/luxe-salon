import "server-only";
import { cache } from "react";
import type { User } from "@supabase/supabase-js";
import { mapProfileRow } from "@/lib/auth/mappers";
import type { AuthContext, UserProfile } from "@/lib/auth/types";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { AppRole } from "@/lib/supabase/types";

export interface SessionState {
  user: User | null;
  profile: UserProfile | null;
}

export const getSession = cache(async (): Promise<SessionState> => {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return { user: null, profile: null };
    }

    const { data: profileRow, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (profileError || !profileRow) {
      return { user, profile: null };
    }

    return { user, profile: mapProfileRow(profileRow) };
  } catch {
    return { user: null, profile: null };
  }
});

export async function getAuthContext(): Promise<AuthContext | null> {
  const { user, profile } = await getSession();
  if (!user || !profile) return null;
  return {
    userId: user.id,
    email: user.email ?? profile.email,
    profile,
  };
}

export function hasRole(profile: UserProfile | null, ...roles: AppRole[]): boolean {
  if (!profile) return false;
  return roles.includes(profile.role);
}

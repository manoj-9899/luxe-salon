import "server-only";
import { createAdminClient, isSupabaseConfigured } from "@/lib/supabase/admin";

export async function isAdminUserSeeded(): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;

  try {
    const supabase = createAdminClient();
    const { count, error } = await supabase
      .from("profiles")
      .select("id", { count: "exact", head: true })
      .eq("role", "admin");

    return !error && (count ?? 0) > 0;
  } catch {
    return false;
  }
}

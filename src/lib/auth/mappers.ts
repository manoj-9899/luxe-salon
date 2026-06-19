import type { Database } from "@/lib/supabase/types";
import type { UserProfile } from "@/lib/auth/types";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

export function mapProfileRow(row: ProfileRow): UserProfile {
  return {
    id: row.id,
    role: row.role,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    staffMemberId: row.staff_member_id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

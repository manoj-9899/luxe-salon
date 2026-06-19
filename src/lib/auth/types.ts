import type { AppRole } from "@/lib/supabase/types";

export type { AppRole };

export interface UserProfile {
  id: string;
  role: AppRole;
  fullName: string;
  email: string | null;
  phone: string | null;
  staffMemberId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AuthContext {
  userId: string;
  email: string | null;
  profile: UserProfile;
}

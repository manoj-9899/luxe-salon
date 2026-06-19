import { NextResponse } from "next/server";

/** Legacy password login removed in Phase 4A — use /auth/login with Supabase Auth. */
export async function POST() {
  return NextResponse.json(
    {
      success: false,
      error: {
        code: "DEPRECATED",
        message: "Use /auth/login with email and password or magic link.",
      },
    },
    { status: 410 }
  );
}

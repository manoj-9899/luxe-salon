import type { Metadata } from "next";
import { requireRoleForPath } from "@/lib/auth/rbac";
import { PortalShell } from "@/components/layout/portal-shell";

export const metadata: Metadata = {
  title: "Staff portal",
  robots: { index: false, follow: false },
};

export default async function StaffLayout({ children }: { children: React.ReactNode }) {
  await requireRoleForPath(["staff"], "/staff");
  return (
    <PortalShell title="Staff portal" subtitle="Team workspace">
      {children}
    </PortalShell>
  );
}

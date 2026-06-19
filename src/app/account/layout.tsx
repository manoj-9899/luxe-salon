import type { Metadata } from "next";
import { requireRoleForPath } from "@/lib/auth/rbac";
import { PortalShell } from "@/components/layout/portal-shell";

export const metadata: Metadata = {
  title: "My account",
  robots: { index: false, follow: false },
};

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  await requireRoleForPath(["customer"], "/account");
  return (
    <PortalShell title="My account" subtitle="Customer portal">
      {children}
    </PortalShell>
  );
}

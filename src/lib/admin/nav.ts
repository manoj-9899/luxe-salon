export const adminNavLinks = [
  { href: "/admin", label: "Dashboard", exact: true },
  { href: "/admin/leads", label: "Leads", exact: false },
  { href: "/admin/customers", label: "Customers", exact: false },
  { href: "/admin/services", label: "Services", exact: false },
  { href: "/admin/gallery", label: "Gallery", exact: false },
  { href: "/admin/staff", label: "Staff", exact: false },
  { href: "/admin/calendar", label: "Calendar", exact: false },
  { href: "/admin/settings", label: "Settings", exact: false },
] as const;

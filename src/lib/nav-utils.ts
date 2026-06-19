/** Returns true when `href` matches the current route (including nested paths). */
export function isNavActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/services") {
    return pathname === "/services" || pathname.startsWith("/services/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export const mobileNavGroups = [
  {
    label: "Treatments",
    links: [{ label: "All services", href: "/services" }],
    serviceCategories: true,
  },
  {
    label: "Bridal",
    links: [{ label: "Bridal Studio", href: "/bridal", highlight: true }],
  },
  {
    label: "Studio",
    links: [
      { label: "About", href: "/about" },
      { label: "Gallery", href: "/gallery" },
      { label: "Reviews", href: "/reviews" },
      { label: "Contact", href: "/contact" },
    ],
  },
] as const;

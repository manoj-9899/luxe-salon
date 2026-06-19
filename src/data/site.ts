export const siteConfig = {
  name: "Luxe Studio Salon & Spa",
  shortName: "Luxe Studio",
  tagline: "Jubilee Hills' address for considered beauty",
  description:
    "Luxe Studio is a premium unisex salon and spa in Jubilee Hills, Hyderabad — offering expert hair, advanced skincare, makeup artistry, and bespoke bridal services since 2018.",
  city: "Hyderabad",
  url: "http://localhost:3000",
  phone: "+918805348821",
  phoneDisplay: "+91 88053 48821",
  email: "manojspawar25@gmail.com",
  whatsapp: "918805348821",
  address: {
    street: "12, Jubilee Hills Road, Road No. 36",
    city: "Hyderabad",
    state: "Telangana",
    pin: "500033",
    country: "India",
    full: "12, Jubilee Hills Road, Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033",
  },
  hours: [
    { days: "Monday – Saturday", time: "10:00 AM – 8:00 PM" },
    { days: "Sunday", time: "10:00 AM – 6:00 PM" },
  ],
  social: {
    instagram: "https://instagram.com/luxestudiosalon",
    facebook: "https://facebook.com/luxestudiosalon",
    google: "https://g.page/luxestudiosalon",
  },
  rating: { score: 4.9, count: 156 },
} as const;

export const navLinks = [
  { label: "Services", href: "/services", mega: true },
  { label: "Bridal Studio", href: "/bridal", highlight: true },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/reviews" },
] as const;

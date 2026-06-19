/**
 * @deprecated Seed source only — use @/lib/content/services for runtime reads.
 */
import { images } from "@/lib/images";

export type ServiceCategory = "hair" | "skin" | "makeup" | "spa";

export interface Service {
  slug: string;
  name: string;
  category: ServiceCategory;
  description: string;
  shortDescription: string;
  duration: number;
  durationLabel: string;
  price: number;
  benefits: string[];
  image: string;
}

export interface CategoryInfo {
  slug: ServiceCategory;
  name: string;
  description: string;
  shortDescription: string;
  image: string;
  serviceCount: number;
}

export const categories: CategoryInfo[] = [
  {
    slug: "hair",
    name: "Hair",
    description:
      "Precision cuts, dimensional colour, keratin smoothing, and restorative treatments — each session shaped around your hair's texture, face shape, and how you actually live.",
    shortDescription: "Cuts, colour, keratin & restorative care",
    image: images.categories.hair,
    serviceCount: 5,
  },
  {
    slug: "skin",
    name: "Skin",
    description:
      "Clinical-grade facials and express treatments using Dermalogica and professional protocols — targeted to your skin type, Hyderabad's climate, and the results you want to see.",
    shortDescription: "Custom facials, cleanup & de-tanning",
    image: images.categories.skin,
    serviceCount: 3,
  },
  {
    slug: "makeup",
    name: "Makeup",
    description:
      "From understated evening elegance to HD bridal perfection — our artists compose looks that photograph beautifully and hold from your first arrival to the final photograph.",
    shortDescription: "Party, engagement & bridal artistry",
    image: images.categories.makeup,
    serviceCount: 3,
  },
  {
    slug: "spa",
    name: "Spa",
    description:
      "Restorative head and body rituals designed to release tension, improve scalp health, and return you to the city feeling genuinely renewed — not merely relaxed.",
    shortDescription: "Head spa & full-body rituals",
    image: images.categories.spa,
    serviceCount: 2,
  },
];

export const services: Service[] = [
  {
    slug: "haircut",
    name: "Haircut",
    category: "hair",
    description:
      "Your haircut at Luxe Studio is a considered process — we study your face shape, hair density, and daily routine before a single strand is cut. Finished with a luxury wash, scalp massage, and a blow-dry styled to your preference.",
    shortDescription: "Face-shape analysis, precision cut, and styled finish",
    duration: 45,
    durationLabel: "45 min",
    price: 800,
    benefits: [
      "Personalised style consultation",
      "Precision cutting techniques",
      "Luxury wash and blow-dry finish",
      "Styling tips for at-home maintenance",
    ],
    image: images.categories.hair,
  },
  {
    slug: "styling",
    name: "Styling",
    category: "hair",
    description:
      "Ceremony-ready hair for engagements, receptions, and celebrations. Our stylists create polished updos, soft waves, or sleek finishes using heat-protective products that hold through Hyderabad's evening humidity.",
    shortDescription: "Occasion styling that lasts the entire evening",
    duration: 60,
    durationLabel: "60 min",
    price: 1200,
    benefits: [
      "Occasion-specific consultation",
      "Premium hold products",
      "Heat styling with protection",
      "Long-lasting finish",
    ],
    image: images.gallery.hair2,
  },
  {
    slug: "coloring",
    name: "Coloring",
    category: "hair",
    description:
      "Dimensional colour crafted by our L'Oréal Professionnel and Schwarzkopf-certified colourists — from sun-kissed balayage to full transformations. Bond-protecting formulas and a gloss finish ensure vibrancy without compromising hair health.",
    shortDescription: "Balayage, highlights, and full colour by certified colourists",
    duration: 120,
    durationLabel: "2 hours",
    price: 3500,
    benefits: [
      "Colour consultation included",
      "Premium professional colour",
      "Bond-protecting formulas",
      "Toner and gloss finish",
    ],
    image: images.gallery.hair1,
  },
  {
    slug: "hair-spa",
    name: "Hair Spa",
    category: "hair",
    description:
      "A restorative ritual for hair stressed by Hyderabad's heat, hard water, or chemical treatments. Includes scalp analysis, aromatic steam therapy, deep massage, and an intensive Kerastase conditioning mask — your hair leaves noticeably softer and more manageable.",
    shortDescription: "Kerastase deep-conditioning with scalp therapy",
    duration: 60,
    durationLabel: "60 min",
    price: 1500,
    benefits: [
      "Scalp analysis and massage",
      "Steam therapy",
      "Intensive conditioning mask",
      "Improved shine and manageability",
    ],
    image: images.categories.hair,
  },
  {
    slug: "keratin-treatment",
    name: "Keratin Treatment",
    category: "hair",
    description:
      "Our signature keratin smoothing treatment eliminates frizz for up to three months, adds mirror-like shine, and cuts your daily styling time significantly. Performed by certified technicians using professional-grade formulas with formaldehyde-free options available.",
    shortDescription: "Three-month frizz control with lasting smoothness",
    duration: 180,
    durationLabel: "3 hours",
    price: 8000,
    benefits: [
      "Frizz elimination",
      "Long-lasting smoothness",
      "Reduced styling time",
      "Heat protection included",
    ],
    image: images.gallery.hair1,
  },
  {
    slug: "facial",
    name: "Facial",
    category: "skin",
    description:
      "A bespoke facial built around your skin's current condition — not a one-size protocol. After analysis, your therapist performs deep cleansing, enzyme exfoliation, targeted serum infusion, and a hydrating mask using Dermalogica professional products.",
    shortDescription: "Skin analysis and fully customised Dermalogica facial",
    duration: 60,
    durationLabel: "60 min",
    price: 2000,
    benefits: [
      "Skin type analysis",
      "Deep cleansing and exfoliation",
      "Targeted serum infusion",
      "Hydrating mask finish",
    ],
    image: images.categories.skin,
  },
  {
    slug: "cleanup",
    name: "Cleanup",
    category: "skin",
    description:
      "The ideal maintenance treatment between full facials — a thorough cleanse, gentle extraction, toning, and moisture lock that restores clarity and glow in under an hour. Perfect before an event or as a monthly skin ritual.",
    shortDescription: "Express pore cleanse and radiance boost",
    duration: 45,
    durationLabel: "45 min",
    price: 1200,
    benefits: [
      "Deep pore cleansing",
      "Gentle extraction",
      "Toning and moisturising",
      "Instant glow boost",
    ],
    image: images.categories.skin,
  },
  {
    slug: "detan",
    name: "Detan",
    category: "skin",
    description:
      "Hyderabad's sun leaves its mark — our de-tanning treatment uses professional-grade actives to lift pigmentation gently while nourishing the skin barrier. Ideal before weddings, vacations, or whenever your tone needs evening out.",
    shortDescription: "Professional de-tan with even-tone restoration",
    duration: 45,
    durationLabel: "45 min",
    price: 1000,
    benefits: [
      "Tan removal",
      "Even skin tone restoration",
      "Natural ingredient formula",
      "Soothing after-care",
    ],
    image: images.categories.skin,
  },
  {
    slug: "party-makeup",
    name: "Party Makeup",
    category: "makeup",
    description:
      "Evening makeup composed for your features, outfit, and the occasion — from luminous natural to full glamour. Long-wear MAC and Charlotte Tilbury products ensure your look holds from cocktail hour to the last photograph.",
    shortDescription: "Long-wear evening makeup by certified artists",
    duration: 60,
    durationLabel: "60 min",
    price: 2500,
    benefits: [
      "Look consultation",
      "Long-wear premium products",
      "Flawless base application",
      "Lash application included",
    ],
    image: images.gallery.makeup1,
  },
  {
    slug: "engagement-makeup",
    name: "Engagement Makeup",
    category: "makeup",
    description:
      "Soft, romantic makeup designed for engagement ceremonies and pre-wedding events — composed to complement both traditional Kanjeevaram and contemporary ensembles. Includes complementary hair styling and a touch-up kit for the evening.",
    shortDescription: "Ceremony-ready makeup with hair styling included",
    duration: 90,
    durationLabel: "90 min",
    price: 5000,
    benefits: [
      "Pre-event skin prep",
      "Camera-ready finish",
      "Complementary hair styling",
      "Touch-up kit provided",
    ],
    image: images.gallery.makeup2,
  },
  {
    slug: "bridal-makeup",
    name: "Bridal Makeup",
    category: "makeup",
    description:
      "Our standalone bridal makeup service for brides who need artistry without a full package. HD application, premium international products, and a dedicated senior artist — camera-ready from the mandap to the reception.",
    shortDescription: "HD bridal makeup with a dedicated senior artist",
    duration: 120,
    durationLabel: "2 hours",
    price: 15000,
    benefits: [
      "HD camera-ready application",
      "Premium international products",
      "Long-lasting waterproof finish",
      "Dedicated bridal artist",
    ],
    image: images.heroBridal,
  },
  {
    slug: "head-spa",
    name: "Head Spa",
    category: "spa",
    description:
      "An immersive scalp ritual combining aromatherapy oils, acupressure massage, and steam therapy. Relieves the tension Hyderabad's pace builds up, stimulates circulation, and creates the foundation for healthier, stronger hair growth.",
    shortDescription: "Aromatherapy scalp massage with steam therapy",
    duration: 45,
    durationLabel: "45 min",
    price: 1800,
    benefits: [
      "Aromatherapy oils",
      "Deep scalp massage",
      "Stress relief",
      "Improved hair health",
    ],
    image: images.categories.spa,
  },
  {
    slug: "body-spa",
    name: "Body Spa",
    category: "spa",
    description:
      "A full-body escape — exfoliation to remove dullness, warm oil massage to release deep muscle tension, and a hydrating wrap that leaves skin silky. Allow 90 minutes and expect to leave noticeably calmer than you arrived.",
    shortDescription: "Exfoliation, warm oil massage, and hydrating wrap",
    duration: 90,
    durationLabel: "90 min",
    price: 3500,
    benefits: [
      "Full-body exfoliation",
      "Warm oil massage",
      "Hydrating body wrap",
      "Deep relaxation",
    ],
    image: images.categories.spa,
  },
];

export function getCategory(slug: string): CategoryInfo | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getServicesByCategory(category: ServiceCategory): Service[] {
  return services.filter((s) => s.category === category);
}

export function getService(category: string, slug: string): Service | undefined {
  return services.find((s) => s.category === category && s.slug === slug);
}

export function getRelatedServices(service: Service, limit = 3): Service[] {
  return services
    .filter((s) => s.category === service.category && s.slug !== service.slug)
    .slice(0, limit);
}

export function getAllServiceSlugs(): { category: string; slug: string }[] {
  return services.map((s) => ({ category: s.category, slug: s.slug }));
}

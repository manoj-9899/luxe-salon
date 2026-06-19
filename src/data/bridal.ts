import { images } from "@/lib/images";

export interface BridalPackage {
  id: string;
  name: string;
  tagline: string;
  price: number;
  featured?: boolean;
  inclusions: string[];
}

export const bridalPackages: BridalPackage[] = [
  {
    id: "essential",
    name: "Classic",
    tagline: "Everything your wedding morning requires",
    price: 35000,
    inclusions: [
      "HD bridal makeup with long-wear, camera-ready finish",
      "Ceremonial hair styling — updo or open, per your trial",
      "Saree or lehenga draping with pin placement for comfort",
      "Pre-wedding consultation with your lead artist",
      "Personal touch-up kit for the ceremony",
    ],
  },
  {
    id: "signature",
    name: "Signature",
    tagline: "Our most chosen package for Hyderabad weddings",
    price: 55000,
    featured: true,
    inclusions: [
      "Everything in Classic",
      "Full bridal trial session 2–4 weeks before your date",
      "Engagement or sangeet makeup for one event",
      "Bridal manicure and pedicure the week of your wedding",
      "Dedicated bridal coordinator from booking to wedding day",
      "Family touch-up for one person on the morning",
    ],
  },
  {
    id: "luxe",
    name: "Maison",
    tagline: "The complete wedding experience, handled end to end",
    price: 85000,
    inclusions: [
      "Everything in Signature",
      "Two bridal trial sessions to refine every detail",
      "On-location bridal service at your venue or home",
      "Pre-bridal facial programme — three sessions in the month before",
      "Groom grooming session at the studio",
      "Family touch-ups for up to three people on the morning",
      "Bridal spa ritual — head and shoulder massage before makeup",
    ],
  },
];

export interface BridalFaq {
  question: string;
  answer: string;
}

export const bridalFaqs: BridalFaq[] = [
  {
    question: "When should I book my bridal consultation?",
    answer:
      "We recommend booking 4–6 months before your wedding, especially for dates between October and February. This ensures trial availability and secures your preferred lead artist. For dates within 30 days, contact us on WhatsApp — we will do our best to accommodate.",
  },
  {
    question: "What happens at the bridal trial?",
    answer:
      "Your trial is a full run-through of your wedding look — makeup, hair, and draping — using the same products and techniques as your wedding day. We photograph the result, note your preferences, and refine at a second trial if your package includes one. Bring your outfit, jewellery, and any inspiration images.",
  },
  {
    question: "Do you travel to my venue on the wedding day?",
    answer:
      "Yes. Our Maison package includes on-location service across Hyderabad. For venues outside city limits — Shamirpet, Gachibowli outskirts, or destination weddings — we arrange travel with advance notice. A travel supplement may apply beyond 25 km from Jubilee Hills.",
  },
  {
    question: "Which makeup brands do you use for brides?",
    answer:
      "We work exclusively with long-wear, HD-formulated products from MAC, Charlotte Tilbury, Huda Beauty, and Estée Lauder. Every product is chosen for longevity under studio lighting, outdoor ceremonies, and professional photography — your look will hold from the first photograph to the last dance.",
  },
  {
    question: "Can I customise a package for my events?",
    answer:
      "Absolutely. Many of our brides add extra trial sessions, additional family touch-ups, or pre-bridal skin treatments during the consultation. Your bridal coordinator will build a proposal around your event schedule, guest count, and budget — with no pressure to commit until you are ready.",
  },
  {
    question: "How do I secure my wedding date?",
    answer:
      "Submit the enquiry form below or message us on WhatsApp with your date and venue. We will confirm artist availability within 24 hours. A 30% deposit reserves your date; the balance is due one week before your wedding morning.",
  },
];

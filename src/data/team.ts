/**
 * @deprecated Seed-only — staff data is managed via CMS (staff_members table).
 */
import { images } from "@/lib/images";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  image: string;
}

export const team: TeamMember[] = [
  {
    id: "1",
    name: "Aditi Rao",
    role: "Founder & Creative Director",
    specialty: "Bridal & Editorial Makeup",
    image: images.founder,
  },
  {
    id: "2",
    name: "Vikram Singh",
    role: "Senior Hair Stylist",
    specialty: "Colour & Keratin Specialist",
    image: images.team[0],
  },
  {
    id: "3",
    name: "Sneha Iyer",
    role: "Lead Skin Therapist",
    specialty: "Advanced Facials & Skin Care",
    image: images.team[1],
  },
  {
    id: "4",
    name: "Riya Kapoor",
    role: "Bridal Makeup Artist",
    specialty: "HD Bridal & Traditional Looks",
    image: images.team[2],
  },
];

export const certifications = [
  { name: "L'Oréal Professionnel", issuer: "Certified Colour Specialist" },
  { name: "Schwarzkopf", issuer: "Advanced Colour Academy" },
  { name: "MAC Pro", issuer: "Certified Makeup Artist" },
  { name: "Kerastase", issuer: "Fusio-Dose Expert" },
  { name: "OPI", issuer: "Nail Care Professional" },
];

export const awards = [
  { name: "Best Bridal Makeup Artist", org: "Hyderabad Wedding Awards", year: 2024 },
  { name: "Top Rated Salon", org: "Google Business", year: 2023 },
  { name: "Excellence in Customer Service", org: "Telangana Beauty Council", year: 2023 },
];

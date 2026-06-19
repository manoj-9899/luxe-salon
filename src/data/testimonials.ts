import { images } from "@/lib/images";

export interface Testimonial {
  id: string;
  name: string;
  service: string;
  quote: string;
  rating: number;
  image: string;
}

export interface GoogleReview {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Priya Sharma",
    service: "Keratin Treatment",
    quote:
      "The keratin treatment completely transformed my frizzy hair. The team at Luxe Studio is incredibly professional and the salon atmosphere is so calming. I won't go anywhere else.",
    rating: 5,
    image: images.testimonials[0],
  },
  {
    id: "2",
    name: "Ananya Reddy",
    service: "Bridal Package",
    quote:
      "Luxe Studio made me feel like a princess on my wedding day. The bridal makeup was flawless and lasted through the entire ceremony and reception. Absolutely worth every rupee.",
    rating: 5,
    image: images.testimonials[1],
  },
  {
    id: "3",
    name: "Meera Krishnan",
    service: "Facial",
    quote:
      "The best facial I've ever had. My skin was glowing for days afterwards. The therapist took time to understand my skin concerns and recommended the perfect treatment.",
    rating: 5,
    image: images.testimonials[2],
  },
  {
    id: "4",
    name: "Sunita Patel",
    service: "Hair Coloring",
    quote:
      "I've been coming to Luxe Studio for over two years. The colour work is always impeccable and the stylists really listen to what you want. True luxury experience.",
    rating: 5,
    image: images.testimonials[3],
  },
  {
    id: "5",
    name: "Rahul Verma",
    service: "Haircut",
    quote:
      "Finally found a salon that does great men's grooming without feeling out of place. Clean, professional, and the haircut was exactly what I asked for.",
    rating: 5,
    image: images.testimonials[1],
  },
  {
    id: "6",
    name: "Kavya Menon",
    service: "Engagement Makeup",
    quote:
      "My engagement makeup was stunning — natural yet glamorous. The artist was so patient and made sure I was comfortable throughout. Highly recommend!",
    rating: 5,
    image: images.testimonials[0],
  },
];

export const googleReviews: GoogleReview[] = [
  {
    id: "g1",
    name: "Divya K.",
    rating: 5,
    text: "Exceptional service and attention to detail. The salon is beautifully designed and immaculately clean. My bridal makeup was perfect!",
    date: "2 weeks ago",
  },
  {
    id: "g2",
    name: "Arjun M.",
    rating: 5,
    text: "Great experience from start to finish. Easy online booking, friendly staff, and excellent haircut. Will definitely return.",
    date: "1 month ago",
  },
  {
    id: "g3",
    name: "Lakshmi R.",
    rating: 5,
    text: "The head spa was incredibly relaxing. I felt completely rejuvenated. Luxe Studio has become my go-to for self-care.",
    date: "1 month ago",
  },
  {
    id: "g4",
    name: "Neha S.",
    rating: 5,
    text: "Best salon in Jubilee Hills. Premium products, skilled therapists, and a wonderful ambiance. Worth the investment.",
    date: "2 months ago",
  },
  {
    id: "g5",
    name: "Pooja A.",
    rating: 4,
    text: "Lovely salon with talented stylists. The hair spa left my hair silky smooth. Only wish they had more weekend slots.",
    date: "2 months ago",
  },
  {
    id: "g6",
    name: "Shruti B.",
    rating: 5,
    text: "Had my pre-wedding facial here and it was amazing. The team really knows bridal skincare. Glowing skin for my big day!",
    date: "3 months ago",
  },
];

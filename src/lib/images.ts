const img = (name: string) => `/images/${name}`;

export const images = {
  hero: img("luxe-hero-home-landscape.png"),
  heroBridal: img("luxe-hero-bridal-landscape.png"),
  salonInterior: img("luxe-salon-interior-wide.png"),
  salonDetail: img("luxe-salon-craft-detail-portrait.png"),
  founder: img("luxe-founder-aditi-rao-portrait.png"),
  categories: {
    hair: img("luxe-category-hair-portrait.png"),
    skin: img("luxe-category-skin-portrait.png"),
    makeup: img("luxe-category-makeup-portrait.png"),
    spa: img("luxe-category-spa-portrait.png"),
  },
  gallery: {
    hair1: img("luxe-gallery-hair-colour-square.png"),
    hair2: img("luxe-gallery-hair-updo-square.png"),
    makeup1: img("luxe-gallery-makeup-evening-square.png"),
    makeup2: img("luxe-gallery-makeup-engagement-square.png"),
    bridal1: img("luxe-gallery-bridal-traditional-square.png"),
    bridal2: img("luxe-gallery-bridal-ceremony-square.png"),
    interior1: img("luxe-gallery-interior-reception-square.png"),
    interior2: img("luxe-gallery-interior-stations-square.png"),
  },
  team: [
    img("luxe-team-vikram-singh-portrait.png"),
    img("luxe-team-sneha-iyer-portrait.png"),
    img("luxe-team-riya-kapoor-portrait.png"),
  ],
  testimonials: [
    img("luxe-testimonial-avatar-01.png"),
    img("luxe-testimonial-avatar-02.png"),
    img("luxe-testimonial-avatar-03.png"),
    img("luxe-testimonial-avatar-04.png"),
  ],
  beforeAfter: {
    before: img("luxe-bridal-before-square.png"),
    after: img("luxe-bridal-after-square.png"),
  },
  social: img("luxe-social-behind-chair-portrait.png"),
} as const;

/** Flat list of every unique image path — used by verify-images script */
export function getAllImagePaths(): string[] {
  const paths: string[] = [
    images.hero,
    images.heroBridal,
    images.salonInterior,
    images.salonDetail,
    images.founder,
    images.categories.hair,
    images.categories.skin,
    images.categories.makeup,
    images.categories.spa,
    images.gallery.hair1,
    images.gallery.hair2,
    images.gallery.makeup1,
    images.gallery.makeup2,
    images.gallery.bridal1,
    images.gallery.bridal2,
    images.gallery.interior1,
    images.gallery.interior2,
    ...images.team,
    ...images.testimonials,
    images.beforeAfter.before,
    images.beforeAfter.after,
    images.social,
  ];
  return [...new Set(paths)];
}

/** @deprecated Use getAllImagePaths — kept for verify script compatibility */
export function getAllImageUrls(): string[] {
  return getAllImagePaths();
}

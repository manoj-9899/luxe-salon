import { siteConfig } from "@/data/site";
import { localArea } from "@/lib/seo/constants";

const base = [
  `salon in ${localArea.city}`,
  `luxury salon ${localArea.neighborhood}`,
  `beauty salon ${localArea.city}`,
  `unisex salon ${localArea.city}`,
  siteConfig.shortName,
];

export const localKeywords = {
  home: [
    ...base,
    `premium salon ${localArea.city}`,
    `hair salon ${localArea.neighborhood}`,
    `spa ${localArea.city}`,
  ],
  services: [
    ...base,
    `hair salon ${localArea.city}`,
    `facial ${localArea.city}`,
    `makeup artist ${localArea.city}`,
    `spa treatments ${localArea.neighborhood}`,
  ],
  bridal: [
    ...base,
    `bridal makeup ${localArea.city}`,
    `bridal makeup artist ${localArea.neighborhood}`,
    `wedding makeup ${localArea.city}`,
    `bridal packages ${localArea.city}`,
    `bridal salon ${localArea.city}`,
  ],
  contact: [
    ...base,
    `salon near ${localArea.neighborhood}`,
    `Luxe Studio ${localArea.city} address`,
    `book salon appointment ${localArea.city}`,
  ],
  reviews: [
    ...base,
    `salon reviews ${localArea.city}`,
    `best salon ${localArea.neighborhood}`,
  ],
  gallery: [
    ...base,
    `salon portfolio ${localArea.city}`,
    `bridal makeup photos ${localArea.city}`,
  ],
  booking: [
    ...base,
    `book salon appointment ${localArea.city}`,
    `online salon booking ${localArea.neighborhood}`,
  ],
  about: [
    ...base,
    `about ${siteConfig.shortName}`,
    `luxury salon ${localArea.neighborhood}`,
  ],
} as const;

export function serviceKeywords(
  serviceName: string,
  categoryName: string
): string[] {
  return [
    `${serviceName} ${localArea.city}`,
    `${serviceName} ${localArea.neighborhood}`,
    `${categoryName.toLowerCase()} ${localArea.city}`,
    `${serviceName} price ${localArea.city}`,
    siteConfig.shortName,
  ];
}

export function categoryKeywords(categoryName: string): string[] {
  return [
    `${categoryName.toLowerCase()} services ${localArea.city}`,
    `${categoryName.toLowerCase()} salon ${localArea.neighborhood}`,
    `best ${categoryName.toLowerCase()} ${localArea.city}`,
    siteConfig.shortName,
  ];
}

export function galleryCategoryKeywords(label: string): string[] {
  return [
    `${label.toLowerCase()} gallery ${localArea.city}`,
    `salon ${label.toLowerCase()} ${localArea.neighborhood}`,
    siteConfig.shortName,
  ];
}

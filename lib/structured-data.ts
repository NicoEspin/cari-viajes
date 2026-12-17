import { socialLinks } from "@/content/social";
import { siteUrl } from "@/lib/metadata";
import { whatsappNumber } from "@/lib/whatsapp";

export const businessId = `${siteUrl}/#organization`;
export const googleMapsUrl = "https://www.google.com/maps?cid=3914438384216386694";

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TravelAgency",
      "@id": businessId,
      name: "Cari Turismo",
      url: siteUrl,
      logo: `${siteUrl}/logo.png`,
      telephone: `+${whatsappNumber}`,
      sameAs: [socialLinks.instagram.url, googleMapsUrl],
      areaServed: {
        "@type": "City",
        name: "Villa Carlos Paz",
        containedInPlace: { "@type": "AdministrativeArea", name: "Córdoba, Argentina" },
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: `+${whatsappNumber}`,
        contactType: "reservas y consultas",
        availableLanguage: "es",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Cari Turismo",
      url: siteUrl,
      inLanguage: "es-AR",
      publisher: { "@id": businessId },
    },
  ],
};

export type BreadcrumbItem = { name: string; path: string };

export function buildBreadcrumbSchema(items: readonly BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteUrl).toString(),
    })),
  };
}

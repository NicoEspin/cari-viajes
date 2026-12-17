import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExcursionDetailPage } from "@/components/excursions/ExcursionDetailPage";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppFab } from "@/components/ui/WhatsAppFab";
import { excursions, getExcursionBySlug } from "@/content/excursions";
import { buildMetadata, siteUrl } from "@/lib/metadata";
import { businessId } from "@/lib/structured-data";
import { JsonLd } from "@/components/ui/JsonLd";

type Params = Promise<{ id: string }>;

export async function generateStaticParams() {
  return excursions.map((excursion) => ({ id: excursion.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const excursion = getExcursionBySlug(id);

  if (!excursion) {
    return buildMetadata({
      title: "Excursion no encontrada | Cari Turismo",
      description: "La excursion solicitada no existe o fue removida.",
      path: "/excursiones",
    });
  }

  return buildMetadata({
    title: excursion.seoTitle,
    description: excursion.seoDescription,
    path: `/excursiones/${excursion.slug}`,
  });
}

export default async function ExcursionDetailRoute({ params }: { params: Params }) {
  const { id } = await params;
  const excursion = getExcursionBySlug(id);

  if (!excursion) {
    notFound();
  }

  const detailSchema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: excursion.shortTitle,
    description: excursion.summary,
    touristType: excursion.category,
    itinerary: {
      "@type": "ItemList",
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: excursion.itinerary.map((stop, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: stop.title,
        description: stop.detail,
      })),
    },
    provider: {
      "@type": "TravelAgency",
      "@id": businessId,
      name: "Cari Turismo",
      url: siteUrl,
    },
    url: `${siteUrl}/excursiones/${excursion.slug}`,
  };

  return (
    <>
      <JsonLd data={detailSchema} />
      <Navbar />
      <ExcursionDetailPage excursion={excursion} />
      <Footer />
      <WhatsAppFab />
    </>
  );
}

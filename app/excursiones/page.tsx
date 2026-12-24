import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ExcursionsIndexPage } from "@/components/excursions/ExcursionsIndexPage";
import { WhatsAppFab } from "@/components/ui/WhatsAppFab";
import {
  excursionCategoryFilters,
  excursionRhythmFilters,
  getFilteredExcursions,
} from "@/content/excursions";
import { buildMetadata, siteUrl } from "@/lib/metadata";
import { JsonLd } from "@/components/ui/JsonLd";

type SearchParams = Promise<{
  categoria?: string;
  ritmo?: string;
}>;

function sanitizeFilter(value: string | undefined, allowed: readonly { value: string }[]) {
  if (!value) {
    return "all";
  }

  return allowed.some((entry) => entry.value === value) ? value : "all";
}

export const metadata = buildMetadata({
  title: "Excursiones en Carlos Paz | Paseos y salidas a las sierras",
  description:
    "Compará excursiones desde Carlos Paz, paseos por el lago y salidas a las sierras. Consultá recorridos, traslados y disponibilidad por WhatsApp.",
  path: "/excursiones",
});

export default async function ExcursionesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const category = sanitizeFilter(params.categoria, excursionCategoryFilters);
  const rhythm = sanitizeFilter(params.ritmo, excursionRhythmFilters);

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: getFilteredExcursions(category, rhythm).map((excursion, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: excursion.shortTitle,
      url: `${siteUrl}/excursiones/${excursion.slug}`,
    })),
  };

  return (
    <>
      <JsonLd data={itemListSchema} />
      <Navbar />
      <ExcursionsIndexPage category={category} rhythm={rhythm} />
      <Footer />
      <WhatsAppFab />
    </>
  );
}

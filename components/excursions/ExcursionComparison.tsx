import Link from "next/link";
import { excursions } from "@/content/excursions";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { editorialSquareWhatsAppButtonClassName } from "@/components/ui/buttonStyles";
import { whatsappMessages } from "@/lib/whatsapp";

export function ExcursionComparison() {
  return (
    <section aria-labelledby="comparison-title" className="px-5 pb-16 md:px-10 md:pb-20">
      <div className="mx-auto max-w-[1200px] border-t border-[var(--border-default)] pt-10">
        <div className="grid gap-6 lg:grid-cols-[0.62fr_1.38fr] lg:items-end">
          <div>
            <SectionEyebrow>Compará tu próximo plan</SectionEyebrow>
            <h2 id="comparison-title" className="mt-4 max-w-[18ch] font-display text-[2rem] leading-[1.02] text-[var(--text-primary)] md:text-[2.8rem]">
              ¿Qué excursión elegir desde Carlos Paz?
            </h2>
          </div>
          <p id="comparison-note" className="max-w-[56ch] text-sm leading-7 text-[var(--text-secondary)]">
            Compará destinos y tiempos para organizar tus días. Algunas propuestas son paseos en Carlos Paz y otras recorren las sierras de Córdoba.
            Los horarios son orientativos: confirmá salidas y traslados para tus fechas por WhatsApp.
          </p>
        </div>
        <div className="mt-8">
          <table aria-describedby="comparison-note" className="w-full table-fixed border-collapse text-left text-sm leading-6 text-[var(--text-secondary)]">
            <caption className="sr-only">Destinos y duración de las experiencias de Cari Turismo</caption>
            <thead className="border-y border-[var(--border-default)] text-xs text-[var(--text-primary)]">
              <tr>
                <th scope="col" className="w-[58%] py-4 pr-4 font-semibold sm:w-[40%]">Experiencia y destino</th>
                <th scope="col" className="py-4 font-semibold">Duración o franja horaria</th>
              </tr>
            </thead>
            <tbody>
              {excursions.map((excursion) => (
                <tr key={excursion.slug} className="border-b border-[var(--border-default)] align-top">
                  <th scope="row" className="py-4 pr-4 font-normal">
                    <Link href={`/excursiones/${excursion.slug}`} className="inline-block py-1 font-semibold text-[var(--brand-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-current">
                      {excursion.shortTitle}
                    </Link>
                    <span className="mt-1 block text-xs leading-6">{excursion.location}</span>
                  </th>
                  <td className="py-5">{excursion.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[52ch] text-sm leading-7 text-[var(--text-secondary)]">
            Contanos cuándo venís, cuántos son y dónde se alojan para consultar qué opciones se pueden combinar.
          </p>
          <WhatsAppButton message={whatsappMessages.cta} className={`${editorialSquareWhatsAppButtonClassName} shrink-0 px-6`}>
            Pedir una recomendación
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}

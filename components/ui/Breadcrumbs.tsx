import Link from "next/link";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildBreadcrumbSchema, type BreadcrumbItem } from "@/lib/structured-data";

export function Breadcrumbs({ items, className }: { items: readonly BreadcrumbItem[]; className?: string }) {
  return (
    <>
      <nav aria-label="Ruta de navegación" className={className}>
        <ol className="flex flex-wrap items-center gap-3 text-[0.66rem] tracking-[0.2em] uppercase text-white/70">
          {items.map((item, index) => (
            <li key={item.path} className="flex items-center gap-3">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {index === items.length - 1 ? (
                <span aria-current="page" className="text-white/90">{item.name}</span>
              ) : (
                <Link href={item.path} className="transition-colors hover:text-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-4">
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={buildBreadcrumbSchema(items)} />
    </>
  );
}

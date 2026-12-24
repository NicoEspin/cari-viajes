import Image from "next/image";
import Link from "next/link";
import { footerLinks } from "@/content/navigation";
import { socialLinks } from "@/content/social";
import { generateWhatsAppLink, whatsappMessages, whatsappNumber } from "@/lib/whatsapp";
import { googleMapsUrl } from "@/lib/structured-data";

export function Footer() {
  return (
    <footer className="bg-[var(--neutral-950)] px-5 py-16 text-[var(--text-on-dark)] md:px-8">
      <div className="mx-auto grid w-full max-w-[1200px] gap-10 md:grid-cols-3">
        <div>
          <Image
            src="/logo2.png"
            alt="Logo secundario de Cari Turismo"
            width={120}
            height={180}
            className="h-auto w-20"
          />
          <p className="mt-4 max-w-xs text-sm text-[var(--text-on-dark-secondary)]">
            Tu guia local en Villa Carlos Paz para excursiones, city tours y
            experiencias con criterio.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-[0.12em] uppercase text-[var(--brand-accent-1)]">
            Navegacion
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-[var(--brand-accent-1)]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-[0.12em] uppercase text-[var(--brand-accent-1)]">
            Contacto
          </h3>
          <div className="mt-4 space-y-3 text-sm">
            <a
              href={generateWhatsAppLink(whatsappMessages.fallback)}
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-[var(--brand-accent-1)]"
            >
              WhatsApp: +{whatsappNumber}
            </a>
            <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="block hover:text-[var(--brand-accent-1)]">
              Cari Turismo en Google Maps
            </a>
            <Link
              href={socialLinks.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-[var(--brand-accent-1)]"
            >
              {socialLinks.instagram.handle}
            </Link>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 flex w-full max-w-[1200px] flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[var(--text-on-dark-secondary)] sm:flex-row sm:items-center sm:justify-between">
        <p>Villa Carlos Paz, Cordoba, Argentina · {new Date().getFullYear()}</p>
        <p>
          Diseño y desarrollo por{" "}
          <a
            href="https://www.synttek.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-sm py-2 font-medium underline underline-offset-4 transition-colors hover:text-[var(--brand-accent-1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-accent-1)]"
          >
            Synttek
          </a>
        </p>
      </div>
    </footer>
  );
}

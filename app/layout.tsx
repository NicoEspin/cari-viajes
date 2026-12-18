import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import { buildMetadata, siteUrl } from "@/lib/metadata";
import { JsonLd } from "@/components/ui/JsonLd";
import { siteSchema } from "@/lib/structured-data";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-display-fallback",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...buildMetadata({
    title: "Cari Turismo | Excursiones y paseos en Carlos Paz",
    description:
      "Descubrí qué hacer en Carlos Paz con Cari Turismo: excursiones, city tours y traslados con asesoramiento local. Consultá disponibilidad por WhatsApp.",
    path: "/",
  }),
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-AR"
      className={`${montserrat.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={siteSchema} />
        {children}
      </body>
    </html>
  );
}

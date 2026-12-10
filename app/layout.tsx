import { googleMaps } from "@/lib/site";
import type { Metadata } from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/manrope";
import { QqFooter } from "@/components/QqFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SiteMotion } from "@/components/SiteMotion";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.quinuaq.com"),
  title: { default: "QuinuaQ | Restaurante de campo en Quinua", template: "%s | QuinuaQ" },
  description: "Cocina ayacuchana, paisaje y propósito social en Quinua. Un restaurante y centro de formación junto a Mama Alice.",
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "QuinuaQ | Cocina ayacuchana en Quinua",
    description: "Cocina ayacuchana, paisaje y hospitalidad en el campo de Quinua.",
    images: [{ url: "/images/og-quinuaq.jpg", width: 1200, height: 630, alt: "Atardecer desde el mirador de QuinuaQ, Ayacucho" }],
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "QuinuaQ | Cocina ayacuchana en Quinua",
    description: "Cocina ayacuchana, paisaje y hospitalidad en el campo de Quinua.",
    images: ["/images/og-quinuaq.jpg"],
  },
};


/** Datos estructurados para buscadores (Google: horario, dirección, carta y reservas). */
const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "QuinuaQ Restaurante",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.quinuaq.com",
  image: "/images/og-quinuaq.jpg",
  servesCuisine: ["Ayacuchana", "Peruana"],
  menu: "/menu-quinuaq.pdf",
  acceptsReservations: "True",
  telephone: "+51 946 393 256",
  address: { "@type": "PostalAddress", streetAddress: "Jr. 9 de Diciembre s/n, Lorenzayocc", addressLocality: "Quinua", addressRegion: "Ayacucho", addressCountry: "PE" },
  geo: { "@type": "GeoCoordinates", latitude: -13.0439825, longitude: -74.1452178 },
  hasMap: googleMaps,
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:30", closes: "17:00" },
  ],
  sameAs: ["https://www.instagram.com/quinuaq/", "https://www.facebook.com/quinuaq/"],
  parentOrganization: { "@type": "NGO", name: "ONG Mama Alice", url: "https://www.mamaalice.org/" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }} />
        <SiteHeader />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <QqFooter />
        <FloatingWhatsApp />
        <SiteMotion />
      </body>
    </html>
  );
}

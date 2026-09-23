import type { Metadata } from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/manrope";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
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
    title: "QuinuaQ | Ayacucho se siente en la mesa",
    description: "Cocina ayacuchana, paisaje y hospitalidad en el campo de Quinua.",
    images: [{ url: "/images/atardecer-corazon-quinuaq.png", width: 1920, height: 1280, alt: "Atardecer desde el mirador de QuinuaQ, Ayacucho" }],
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "QuinuaQ | Ayacucho se siente en la mesa",
    description: "Cocina ayacuchana, paisaje y hospitalidad en el campo de Quinua.",
    images: ["/images/atardecer-corazon-quinuaq.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es" data-scroll-behavior="smooth"><body><SiteHeader /><div id="main-content" tabIndex={-1}>{children}</div><SiteFooter /></body></html>;
}

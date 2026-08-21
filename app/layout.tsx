import type { Metadata } from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/manrope";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "QuinuaQ | Restaurante de campo en Quinua", template: "%s | QuinuaQ" },
  description: "Cocina ayacuchana, productos de la región y una vista extraordinaria en el campo de Quinua.",
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "QuinuaQ | Ayacucho frente al valle",
    description: "Cocina ayacuchana, paisaje y hospitalidad en el campo de Quinua.",
    images: [{ url: "/og.png", width: 1731, height: 909, alt: "QuinuaQ, restaurante de campo frente al valle de Quinua" }],
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "QuinuaQ | Ayacucho frente al valle",
    description: "Cocina ayacuchana, paisaje y hospitalidad en el campo de Quinua.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es" data-scroll-behavior="smooth"><body><SiteHeader /><div id="main-content" tabIndex={-1}>{children}</div><SiteFooter /></body></html>;
}

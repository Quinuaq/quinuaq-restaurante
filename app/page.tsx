import type { Metadata } from "next";
import { RestaurantHeroVideo } from "@/components/RestaurantHeroVideo";
import { GloriaHorarios } from "@/components/GloriaHorarios";
import { GloriaMenu } from "@/components/GloriaMenu";
import { GloriaCartaCards } from "@/components/GloriaCartaCards";
import { GloriaComoLlegar } from "@/components/GloriaComoLlegar";
import { GloriaReviews } from "@/components/GloriaReviews";
import { GloriaReservas } from "@/components/GloriaReservas";
import { GloriaCasitasEvents } from "@/components/GloriaCasitasEvents";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main className="gloria-page-root">
      {/* 1. Video hero */}
      <RestaurantHeroVideo />

      {/* 2. Visítanos: Horarios de Atención */}
      <GloriaHorarios />

      {/* 3. Nuestro Menú: Narrative & 2-Column Showcase with Quote Card */}
      <GloriaMenu />

      {/* 4. Nuestra Carta: 4 Collection Cards + PDF Download */}
      <GloriaCartaCards />

      {/* 5. Ubicación: Google Maps & Waze Directions Cards */}
      <GloriaComoLlegar />

      {/* 6. Opiniones (enlace a Google) y reconocimientos verificables */}
      <GloriaReviews />

      {/* 7. Reservas: WhatsApp Table Planner Card */}
      <GloriaReservas />

      {/* 8. Valle & Propósito: Casitas QuinuaQ & Mama Alice */}
      <GloriaCasitasEvents />
    </main>
  );
}

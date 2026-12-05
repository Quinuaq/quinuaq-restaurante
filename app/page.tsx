import type { Metadata } from "next";
import { RestaurantHeroVideo } from "@/components/RestaurantHeroVideo";
import { QqHorarios } from "@/components/QqHorarios";
import { QqMenu } from "@/components/QqMenu";
import { QqCarta } from "@/components/QqCarta";
import { QqComoLlegar } from "@/components/QqComoLlegar";
import { QqOpiniones } from "@/components/QqOpiniones";
import { QqReservas } from "@/components/QqReservas";
import { QqValleProposito } from "@/components/QqValleProposito";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main className="qq-page-root">
      {/* 1. Video hero */}
      <RestaurantHeroVideo />

      {/* 2. Visítanos: Horarios de Atención */}
      <QqHorarios />

      {/* 3. Nuestro Menú: Narrative & 2-Column Showcase with Quote Card */}
      <QqMenu />

      {/* 4. Nuestra Carta: 4 Collection Cards + PDF Download */}
      <QqCarta />

      {/* 5. Ubicación: Google Maps & Waze Directions Cards */}
      <QqComoLlegar />

      {/* 6. Opiniones (enlace a Google) y reconocimientos verificables */}
      <QqOpiniones />

      {/* 7. Reservas: WhatsApp Table Planner Card */}
      <QqReservas />

      {/* 8. Valle & Propósito: Casitas QuinuaQ & Mama Alice */}
      <QqValleProposito />
    </main>
  );
}

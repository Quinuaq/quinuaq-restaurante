import type { Metadata } from "next";
import { Action, Photo, VisitInvitation } from "@/components/Editorial";
import { lodgingUrl, whatsapp } from "@/lib/site";
export const metadata: Metadata = { alternates: { canonical: "/experiencia" }, title: "El lugar", description: "Una pausa en el campo de Quinua: terrazas, paisaje y encuentros en QuinuaQ, Ayacucho." };
export default function Experiencia() {
  return <main className="experience-page">
    <section className="place-opening wrap"><div className="place-copy"><h1>El restaurante<br />en Quinua</h1><p>Nuestra terraza y el mirador se encuentran en Lorenzayocc, en el distrito de Quinua. Conoce los espacios para almorzar, visitar en familia o celebrar un evento.</p><Action href="/visitanos" variant="text">Cómo llegar a QuinuaQ</Action></div><Photo src="/images/b91870_img1f.jpg" alt="Mesas de madera en la terraza del restaurante QuinuaQ" priority position="center 38%" /></section>
    <section className="experience-stories wrap"><div className="section-heading"><h2 data-reveal="title">Los espacios de QuinuaQ</h2></div><div className="experience-cards">
      <article><Photo src="/images/b65272_img1f.jpg" alt="Una familia junto al mirador con forma de corazón de QuinuaQ" /><h3>El mirador</h3><p>El corazón del mirador enmarca el paisaje de Ayacucho. Un espacio para conocer durante tu visita al restaurante.</p></article>
      <article><Photo src="/images/b108395_img1f.jpg" alt="Una pareja celebrando su matrimonio en el jardín de QuinuaQ" position="center 60%" /><h3>Eventos privados</h3><p>Cumpleaños, matrimonios y encuentros de grupo. Conversemos sobre lo que tienes en mente.</p><Action href={whatsapp} external variant="text">Consultar por un evento</Action></article>
      <article><Photo src="/images/b103203_img1f.jpg" alt="Niños participando en actividades de QuinuaQ" /><h3>Visitas con niños</h3><p>Jardines y espacios para los más pequeños. Pregunta por las actividades disponibles para tu visita.</p></article>
    </div></section>
    <section className="sunset-story"><Photo src="/images/atardecer-corazon-quinuaq.png" alt="El atardecer en el mirador de QuinuaQ" sizes="(max-width: 760px) 100vw, 60vw" position="center 50%" /><div><h2 data-reveal="title">Casitas de<br />campo</h2><p>Puedes alojarte en las casitas y habitaciones de QuinuaQ. Consulta las capacidades, tarifas y condiciones de reserva.</p><Action href={lodgingUrl}>Descubrir las casitas</Action></div></section>
    <VisitInvitation />
  </main>;
}

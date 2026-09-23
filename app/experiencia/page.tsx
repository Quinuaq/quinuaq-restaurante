import type { Metadata } from "next";
import { Action, Photo, VisitInvitation } from "@/components/Editorial";
import { lodgingUrl, whatsapp } from "@/lib/site";
export const metadata: Metadata = { title: "El lugar", description: "Una pausa en el campo de Quinua: terrazas, paisaje y encuentros en QuinuaQ, Ayacucho." };
export default function Experiencia() {
  return <main className="experience-page">
    <section className="place-opening wrap"><div className="place-copy"><p className="eyebrow">El lugar · Quinua, Ayacucho</p><h1>Un poco más cerca<br /><em>de lo que importa.</em></h1><p>Una conversación que se alarga. El aire del campo. La vista que acompaña el almuerzo. Aquí no hace falta llenar el día para disfrutarlo.</p><Action href="/visitanos" variant="text">Cómo llegar a QuinuaQ</Action></div><Photo src="/images/b91870_img1f.jpg" alt="Mesas de madera en la terraza del restaurante QuinuaQ" priority position="center 38%" /></section>
    <section className="experience-stories wrap"><div className="section-heading"><p className="eyebrow">A tu ritmo</p><h2>Hay muchas formas<br />de <em>disfrutar el campo.</em></h2></div><div className="experience-cards">
      <article><Photo src="/images/b65272_img1f.jpg" alt="Una familia junto al mirador con forma de corazón de QuinuaQ" /><p className="eyebrow">Compartir</p><h3>El tiempo en familia.</h3><p>Una mesa para reunirse y rincones para descubrir juntos, con el valle siempre presente.</p></article>
      <article><Photo src="/images/b108395_img1f.jpg" alt="Una pareja celebrando su matrimonio en el jardín de QuinuaQ" position="center 60%" /><p className="eyebrow">Celebrar</p><h3>Los días que se recuerdan.</h3><p>Cumpleaños, matrimonios y encuentros de grupo. Conversemos sobre lo que tienes en mente.</p><Action href={whatsapp} external variant="text">Consultar por un evento</Action></article>
      <article><Photo src="/images/b103203_img1f.jpg" alt="Niños participando en actividades de QuinuaQ" /><p className="eyebrow">Descubrir</p><h3>La curiosidad también viene.</h3><p>Jardines y espacios para los más pequeños. Pregunta por las actividades disponibles para tu visita.</p></article>
    </div></section>
    <section className="sunset-story"><Photo src="/images/atardecer-corazon-quinuaq.png" alt="El atardecer en el mirador de QuinuaQ" sizes="(max-width: 760px) 100vw, 60vw" position="center 50%" /><div><p className="eyebrow">Casitas QuinuaQ</p><h2>¿Y si esta vez<br /><em>te quedas?</em></h2><p>Haz de tu visita una escapada. Conoce nuestras opciones de alojamiento y despierta con más tiempo para disfrutar de Quinua.</p><Action href={lodgingUrl}>Descubrir las casitas</Action></div></section>
    <VisitInvitation />
  </main>;
}

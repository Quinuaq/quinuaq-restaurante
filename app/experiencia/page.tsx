import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "La experiencia", description: "Paisaje, terrazas, celebraciones y un día en el campo de Quinua." };

export default function Experiencia() {
  return <main className="inner-page experience-page">
    <section className="visual-hero"><img src="/images/b108397_img1f.jpg" alt="QuinuaQ y el paisaje de Quinua" fetchPriority="high" /><div><p className="eyebrow light">La experiencia</p><h1>Un día entero<br /><em>en el campo.</em></h1></div></section>
    <section className="experience-intro wrap"><p className="section-index">MÁS QUE ALMUERZO</p><h2>Una pausa en medio<br />del paisaje.</h2><p>Ven en familia, celebra algo importante o aléjate del ruido. Entre terrazas y jardines, el tiempo recupera otro ritmo.</p></section>
    <section className="experience-grid wrap"><article><img src="/images/b91870_img1f.jpg" alt="Terraza preparada para recibir a los visitantes" loading="lazy" decoding="async" /><small>Celebraciones</small><h3>Fechas que merecen un lugar especial.</h3><p>Matrimonios, cumpleaños y encuentros privados con el valle como escenario.</p></article><article><img src="/images/b103203_img1f.jpg" alt="Actividad para niños en QuinuaQ" loading="lazy" decoding="async" /><small>En familia</small><h3>Espacio para los más pequeños.</h3><p>Actividades, jardines y una aldea de duendes para descubrir jugando.</p></article><article><img src="/images/b68581_img1f.jpg" alt="Aventura al aire libre en Quinua" loading="lazy" decoding="async" /><small>Aire libre</small><h3>Montaña, campo y aventura.</h3><p>Una experiencia para moverse, respirar y volver a mirar el paisaje.</p></article></section>
    <section className="experience-banner"><img src="/images/atardecer-corazon-quinuaq.png" alt="Atardecer sobre el valle visto desde QuinuaQ" loading="lazy" decoding="async" /><div><p className="eyebrow light">Cuando baja la tarde</p><h2>Quédate hasta<br />que baje el sol.</h2><Link className="button sunset" href="/visitanos">Planea tu visita <span>↗</span></Link></div></section>
  </main>;
}

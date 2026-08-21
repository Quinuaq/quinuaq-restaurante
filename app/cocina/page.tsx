import type { Metadata } from "next";
import { whatsapp } from "@/components/SiteHeader";

export const metadata: Metadata = { title: "La cocina", description: "Carta y especialidades de la cocina ayacuchana de QuinuaQ." };

const menu = [
  ["Chaufa de quinua", "Langostino, filete de trucha, quinua y verduras orientales", "S/ 32"],
  ["Puré de asado negro", "Carne, papas nativas, salsa dulce y ensalada", "S/ 30"],
  ["Brochetas vietnamitas", "Pollo, cerdo, papas, encurtido de pepino y qapchi", "S/ 28"],
  ["Lomo saltado", "Carne, papas nativas, tomate y cebolla", "S/ 28"],
  ["Anticucho de corazón", "Papas nativas, choclo, ensalada y qapchi", "S/ 20"],
  ["Trucha al curry", "Leche de coco y arroz al ajonjolí", "S/ 30"],
];

export default function Cocina() {
  return <main className="inner-page cuisine-page">
    <section className="page-hero split"><div className="page-title"><p className="eyebrow">La cocina</p><h1>La tierra<br /><em>en la mesa.</em></h1><p>Ingredientes de Ayacucho, recetas que reconocemos y una mirada contemporánea que nunca pierde el origen.</p></div><div className="page-hero-photo"><img src="/images/b66433_img1f.jpg" alt="Cocina ayacuchana contemporánea de QuinuaQ" fetchPriority="high" /></div></section>
    <section className="menu-editorial wrap"><div className="menu-intro"><p className="section-index">ESPECIALIDADES</p><h2>De nuestra<br />cocina.</h2><p>Nuestra carta cambia con la temporada y la disponibilidad de productos locales.</p></div><div className="menu-list">{menu.map(([name, detail, price], i) => <article key={name}><small>0{i + 1}</small><div><h3>{name}</h3><p>{detail}</p></div><b>{price}</b></article>)}</div></section>
    <section className="food-gallery"><img src="/images/b65268_img1f.jpg" alt="Sopa y paisaje de Quinua" loading="lazy" decoding="async" /><img src="/images/b65272_img3f.jpg" alt="Mesa completa en QuinuaQ" loading="lazy" decoding="async" /></section>
    <section className="page-cta"><div><p className="eyebrow light">Tu próxima mesa</p><h2>Ven con tiempo.<br />Y con hambre.</h2></div><div><a className="button pale" href="/menu-quinuaq.pdf" target="_blank">Ver carta completa <span>↗</span></a><a className="button outline-light" href={whatsapp} target="_blank" rel="noreferrer">Reservar <span>↗</span></a></div></section>
  </main>;
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Nuestra historia", description: "Quinua Querida: formación, cocina y oportunidades para jóvenes de Ayacucho." };

export default function Historia() {
  return <main className="inner-page story-page">
    <section className="page-hero split reverse"><div className="page-title"><p className="eyebrow">Nuestra historia</p><h1>Quinua<br /><em>Querida.</em></h1><p>Un restaurante nacido para compartir la cocina, transmitir un oficio y abrir oportunidades.</p></div><div className="page-hero-photo"><img src="/images/b65261_img1f.jpg" alt="Mujeres de la comunidad de Quinua" fetchPriority="high" /></div></section>
    <section className="story-lead wrap"><p className="section-index">POR QUÉ EXISTIMOS</p><h2>La buena cocina<br />también transforma.</h2><div><p>Cuando comes en QuinuaQ, comes en un Centro de Formación en Hostelería. Jóvenes de la zona se forman gratuitamente como cocineros, anfitriones, bartenders y guías.</p><p>Aprenden haciendo, acompañados por profesionales y con las herramientas necesarias para encontrar trabajo al terminar su formación.</p></div></section>
    <section className="training"><div className="training-photo"><img src="/images/b100259_img1f.jpg" alt="Estudiantes aprendiendo en la cocina de QuinuaQ" loading="lazy" decoding="async" /></div><div className="training-copy"><p className="eyebrow light">Aprender haciendo</p><h2>Una cocina abierta<br />al futuro.</h2><p>QuinuaQ fue impulsado con el apoyo de Mama Alice, organización que trabaja junto a niños, jóvenes y familias de Ayacucho. El restaurante suma a esa misión a través de formación profesional y trabajo digno.</p><a className="button pale" href="https://www.mamaalice.org/" target="_blank" rel="noreferrer">Conoce a Mama Alice <span>↗</span></a></div></section>
    <section className="meaning wrap"><span>Q</span><div><p className="section-index">EL NOMBRE</p><h2>QuinuaQ significa<br /><em>Quinua Querida.</em></h2></div><p>Un homenaje al pueblo de ceramistas, a su paisaje y a las personas que hacen posible cada servicio.</p></section>
    <section className="story-cta"><div><p className="eyebrow light">La historia continúa</p><h2>Alrededor<br />de la mesa.</h2></div><div><p>La mejor manera de conocer QuinuaQ es venir, probar nuestra cocina y compartir el paisaje con nosotros.</p><Link className="button pale" href="/visitanos">Planea tu visita <span>↗</span></Link></div></section>
  </main>;
}

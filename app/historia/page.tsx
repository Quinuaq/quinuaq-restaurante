import type { Metadata } from "next";
import { Action, Arrow, Photo, VisitInvitation } from "@/components/Editorial";
import { awardSource } from "@/lib/site";
export const metadata: Metadata = { alternates: { canonical: "/historia" }, title: "Nuestro propósito", description: "QuinuaQ y Mama Alice: un restaurante y centro de formación que abre oportunidades para jóvenes de Ayacucho." };
export default function Historia() {
  return <main className="story-page">
    <section className="editorial-heading wrap"><div><h1>QuinuaQ<br />y Mama Alice</h1></div><div><p>QuinuaQ significa Quinua Querida. Somos un restaurante y centro de formación en hostelería que trabaja junto a Mama Alice en Ayacucho.</p><a className="inline-link" href="#nuestro-proposito">Conocer el proyecto <Arrow /></a></div></section>
    <figure className="story-cover wrap"><Photo src="/images/b65269_img1f.jpg" alt="Jóvenes aprendiendo el oficio de cocina en el centro de formación QuinuaQ" priority sizes="90vw" position="center 46%" /><figcaption>El oficio se aprende haciendo, acompañado de un equipo.</figcaption></figure>
    <section className="story-content wrap" id="nuestro-proposito"><div><h2 data-reveal="title">Formación<br />en hostelería</h2></div><div><p>QuinuaQ es un restaurante y un centro de formación en hostelería. Jóvenes de la zona acceden de manera gratuita a la formación en cocina, servicio, bar y guiado.</p><p>El servicio de cada día es también un espacio de aprendizaje: desarrollar un oficio, ganar experiencia y prepararse para el mundo del trabajo.</p></div></section>
    <section className="social-story"><div className="wrap social-grid"><Photo src="/images/b65261_img1f.jpg" alt="Encuentro de mujeres de la comunidad vinculada a QuinuaQ" /><div><h2 data-reveal="title">El trabajo<br />con la comunidad</h2><p>Nuestras utilidades apoyan los programas de Mama Alice dirigidos a niños, jóvenes y familias de Ayacucho. La hospitalidad se convierte así en una manera de acompañar a nuestra comunidad.</p><Action href="https://www.mamaalice.org/" external variant="text">Conoce a Mama Alice</Action></div></div></section>
    <section className="award-story wrap"><div><h2 data-reveal="title">Prácticas<br />Sostenibles.</h2><span className="award-edition">Perú, Mucho Gusto · Tacna 2026</span></div><div><p>PROMPERÚ reconoció el modelo de formación e impacto social de QuinuaQ. Un reconocimiento al trabajo de quienes aprenden, enseñan y hacen posible este proyecto.</p><Action href={awardSource} external variant="text">Leer el reconocimiento</Action></div></section>
    <VisitInvitation />
  </main>;
}

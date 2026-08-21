import type { Metadata } from "next";
import { whatsapp } from "@/components/SiteHeader";

export const metadata: Metadata = { title: "Visítanos", description: "Horarios, reservas y cómo llegar a QuinuaQ desde la plaza de Quinua." };
const googleMaps = "https://www.google.com/maps/place/QUINUAQ/@-13.0439825,-74.1452178,17z/data=!3m1!4b1!4m6!3m5!1s0x910d7f3044eba9bb:0x5931bb2f0d546d2c!8m2!3d-13.0439825!4d-74.1452178!16s%2Fg%2F11h9158_xm?entry=ttu&g_ep=EgoyMDI2MDgxMi4wIKXMDSoASAFQAw%3D%3D";

export default function Visitanos() {
  return <main className="inner-page visit-page">
    <section className="visit-hero"><div><p className="eyebrow">Visítanos</p><h1>Tu mesa<br />en Quinua.</h1><p>A diez minutos de la plaza, donde termina la ciudad y empieza el campo.</p><a className="button solid" href={whatsapp} target="_blank" rel="noreferrer">Reservar por WhatsApp <span>↗</span></a></div><img src="/images/b108397_img1f.jpg" alt="Entrada y exteriores de QuinuaQ" fetchPriority="high" /></section>
    <section className="visit-details wrap"><div><small>Dirección</small><h3>Jr. 9 de Diciembre s/n<br />Lorenzayocc, Quinua</h3><a className="arrow-link" href={googleMaps} target="_blank" rel="noreferrer">Abrir en Google Maps <span>↗</span></a></div><div><small>Horario</small><h3>Lunes y miércoles a domingo<br />9:30 a. m. — 5:00 p. m.</h3><p>Martes cerrado</p></div><div><small>Contacto</small><h3>+51 946 393 256<br />info.quinuaq@gmail.com</h3></div></section>
    <section className="route"><div className="route-copy"><p className="eyebrow light">Cómo llegar</p><h2>Desde la plaza<br />de Quinua.</h2><ol><li><span>01</span>Después del mercado, gira a la izquierda.</li><li><span>02</span>Avanza cinco cuadras y vuelve a girar a la izquierda.</li><li><span>03</span>Sigue las señales de QuinuaQ hasta el camino de tierra.</li></ol></div><a className="route-photo" href={googleMaps} target="_blank" rel="noreferrer" aria-label="Abrir la ubicación de QuinuaQ en Google Maps"><img src="/images/b91871_img1f.jpg" alt="Ruta hacia el restaurante QuinuaQ" loading="lazy" decoding="async" /><span>Abrir en Google Maps <b>↗</b></span></a></section>
    <section className="contact-band"><p>¿Vienes con un grupo grande o quieres organizar un evento?</p><a className="button dark" href={whatsapp} target="_blank" rel="noreferrer">Conversemos <span>↗</span></a></section>
  </main>;
}

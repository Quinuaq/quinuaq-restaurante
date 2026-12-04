import Link from "next/link";
import { googleMaps, lodgingUrl, whatsapp } from "@/lib/site";
import { Logo } from "./SiteHeader";
import { Arrow } from "./Editorial";
export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-grid wrap">
    <div className="footer-brand"><Logo light /><p>Cocina de nuestra tierra.<br />Oportunidades para nuestra gente.</p><a href="https://www.mamaalice.org/" target="_blank" rel="noopener noreferrer" className="footer-purpose">Un proyecto junto a Mama Alice <Arrow diagonal /></a></div>
    <nav aria-label="Explorar QuinuaQ"><p className="footer-label">Descubre</p><Link href="/cocina">Nuestra cocina</Link><Link href="/experiencia">El lugar</Link><Link href="/historia">Nuestro propósito</Link><a href={lodgingUrl}>Casitas QuinuaQ <Arrow diagonal /></a></nav>
    <div><p className="footer-label">Ven a Quinua</p><a href={googleMaps} target="_blank" rel="noopener noreferrer">Jr. 9 de Diciembre s/n<br />Lorenzayocc, Quinua</a><p className="footer-hours">Lun. y mié. a dom.<br />9:30 a. m. — 5:00 p. m.</p></div>
    <div><p className="footer-label">Conversemos</p><a href="tel:+51946393256">+51 946 393 256</a><a href="mailto:info.quinuaq@gmail.com">info.quinuaq@gmail.com</a><a className="footer-reserve" href={whatsapp} target="_blank" rel="noopener noreferrer">Reservar por WhatsApp <Arrow diagonal /></a></div>
  </div><div className="footer-bottom wrap"><span>© {new Date().getFullYear()} QuinuaQ</span><span>Lorenzayocc, Quinua, Ayacucho.</span><Link href="/visitanos">Cómo llegar <Arrow diagonal /></Link></div></footer>;
}

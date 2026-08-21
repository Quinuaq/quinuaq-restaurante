import Link from "next/link";
import { lodgingUrl, whatsapp } from "./SiteHeader";

export function SiteFooter() {
  return (
    <>
      <footer className="site-footer">
        <div><Link className="footer-logo" href="/" aria-label="QuinuaQ, inicio"><img src="/logo-quinuaq.png" alt="" /></Link><p>Comida con corazón<br />y una historia.</p></div>
        <div className="footer-nav"><small>Explora</small><Link href="/cocina">Cocina</Link><Link href="/experiencia">Experiencia</Link><Link href="/historia">Historia</Link><Link href="/visitanos">Visítanos</Link><a href={lodgingUrl}>Casitas ↗</a></div>
        <div className="footer-contact"><small>Encuéntranos</small><Link href="/visitanos">Jr. 9 de Diciembre s/n<br />Lorenzayocc, Quinua</Link><a href="tel:+51946393256">+51 946 393 256</a></div>
        <div className="footer-bottom"><span>© 2026 QuinuaQ · Ayacucho, Perú</span><a href="mailto:info.quinuaq@gmail.com">info.quinuaq@gmail.com</a></div>
      </footer>
      <a className="mobile-book" href={whatsapp} target="_blank" rel="noreferrer">Reservar mesa <span>↗</span></a>
    </>
  );
}

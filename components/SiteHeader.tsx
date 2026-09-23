"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { lodgingUrl, whatsapp } from "@/lib/site";
import { Arrow } from "./Editorial";

const links = [["/cocina", "Cocina"], ["/experiencia", "El lugar"], ["/historia", "Nuestro propósito"], ["/visitanos", "Visítanos"]];
export function Logo({ light = false }: { light?: boolean }) {
  return <Link className={`brand${light ? " brand-light" : ""}`} href="/" aria-label="QuinuaQ, inicio"><span className="brand-image"><Image src="/logo-quinuaq.png" alt="QuinuaQ Restaurante" width={132} height={94} priority /></span></Link>;
}
export function SiteHeader() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => dialogRef.current?.close();
  useEffect(() => { dialogRef.current?.close(); }, [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [menuOpen]);
  return <header className="site-header">
    <a className="skip-link" href="#main-content">Saltar al contenido</a>
    <Logo />
    <nav className="desktop-nav" aria-label="Navegación principal">{links.map(([href, label]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}</nav>
    <div className="header-actions"><a className="property-switch" href={lodgingUrl}>Casitas <Arrow diagonal /></a><a className="header-book" href={whatsapp} target="_blank" rel="noopener noreferrer">Reservar <Arrow diagonal /></a><button className="menu-toggle" aria-label="Abrir menú" aria-haspopup="dialog" aria-expanded={menuOpen} aria-controls="navigation-dialog" onClick={() => { dialogRef.current?.showModal(); setMenuOpen(true); }}><span /><span /></button></div>
    <dialog id="navigation-dialog" className="navigation-dialog" ref={dialogRef} onClose={() => setMenuOpen(false)} aria-label="Menú principal">
      <div className="dialog-heading"><Logo /><button className="menu-close" onClick={closeMenu} aria-label="Cerrar menú">×</button></div>
      <nav aria-label="Navegación móvil">{links.map(([href, label], i) => <Link key={href} href={href} onClick={closeMenu} aria-current={pathname === href ? "page" : undefined}><span className="nav-number">0{i + 1}</span>{label}<Arrow /></Link>)}<a href={lodgingUrl}><span className="nav-number">05</span>Casitas<Arrow diagonal /></a></nav>
      <div className="dialog-footer"><a className="action action-solid" href={whatsapp} target="_blank" rel="noopener noreferrer">Reservar una mesa <Arrow diagonal /></a><p>Campo, cocina y comunidad.<br />Quinua · Ayacucho · Perú</p></div>
    </dialog>
  </header>;
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const links = [
  ["/cocina", "Cocina"],
  ["/experiencia", "Experiencia"],
  ["/historia", "Historia"],
  ["/visitanos", "Visítanos"],
];

export const whatsapp = "https://wa.me/51946393256?text=Hola%20QuinuaQ,%20quisiera%20reservar%20una%20mesa";
export const lodgingUrl = process.env.NEXT_PUBLIC_LODGING_URL ?? (process.env.NODE_ENV === "development" ? "http://localhost:3001" : "https://casitas.quinuaq.com");

export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="QuinuaQ, inicio">
      <img src="/logo-quinuaq.png" alt="" />
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    menuRef.current?.removeAttribute("open");
  }, [pathname]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Saltar al contenido</a>
      <Logo />
      <nav className="desktop-nav" aria-label="Navegación principal">
        {links.map(([href, label]) => <Link href={href} key={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}
        <a className="nav-property-switch" href={lodgingUrl}>Casitas <span>↗</span></a>
      </nav>
      <a className="header-book" href={whatsapp} target="_blank" rel="noreferrer">Reservar <span>↗</span></a>
      <details className="mobile-menu" ref={menuRef}>
        <summary aria-label="Abrir menú"><i /><i /><i /></summary>
        <div className="mobile-panel">
          <Logo />
          <nav aria-label="Navegación móvil">
            {links.map(([href, label], index) => <Link href={href} key={href} aria-current={pathname === href ? "page" : undefined}><small>0{index + 1}</small>{label}<span>↗</span></Link>)}
            <a className="mobile-property-switch" href={lodgingUrl}><small>05</small>Casitas<span>↗</span></a>
          </nav>
          <a className="mobile-panel-book" href={whatsapp} target="_blank" rel="noreferrer">Reservar una mesa <span>↗</span></a>
          <p>Quinua · Ayacucho · Perú</p>
        </div>
      </details>
    </header>
  );
}

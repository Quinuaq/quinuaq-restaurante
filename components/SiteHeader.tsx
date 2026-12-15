"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { eventsUrl, lodgingUrl } from "@/lib/site";
import { Arrow, CloseIcon } from "./Editorial";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Image
      src="/logo-quinuaq.png"
      alt="QuinuaQ Restaurante"
      width={120}
      height={68}
      priority
      className={`qq-logo-img ${light ? "qq-logo-light" : ""}`}
    />
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const homeAnchor = (hash: string) => (pathname === "/" ? hash : `/${hash}`);

  const closeMenu = () => {
    dialogRef.current?.close();
    setMenuOpen(false);
  };

  // Al cambiar de página se cierra el menú; el evento onClose del <dialog> actualiza el estado.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  return (
    <header className="qq-header">
      <div className="qq-header-inner">
        {/* Brand Logo in natural colors */}
        <Link href="/" className="qq-brand" aria-label="QuinuaQ Restaurante">
          <Image
            src="/logo-quinuaq.png"
            alt="QuinuaQ Restaurante"
            width={120}
            height={68}
            priority
            className="qq-logo-img"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="qq-desktop-nav" aria-label="Navegación principal">
          <Link href="/cocina">CARTA</Link>
          <a href={homeAnchor("#reservas")}>RESERVAS</a>
          <a href={homeAnchor("#como-llegar")}>CÓMO LLEGAR</a>
          <a href={eventsUrl}>EVENTOS</a>
          <a href={lodgingUrl} target="_blank" rel="noopener noreferrer" className="qq-casitas-link">
            CASITAS ↗
          </a>
        </nav>

        {/* Right CTA Button & Mobile Toggle */}
        <div className="qq-header-actions">
          <a href={homeAnchor("#reservas")} className="qq-reservas-btn">
            Reservas
          </a>

          <button
            className="qq-menu-toggle"
            aria-label="Abrir menú"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => {
              dialogRef.current?.showModal();
              setMenuOpen(true);
            }}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile Slide-over Dialog */}
      <dialog
        ref={dialogRef}
        className="qq-mobile-dialog"
        onClose={() => setMenuOpen(false)}
        aria-label="Menú principal"
      >
        <div className="dialog-header">
          <Image src="/logo-quinuaq.png" alt="QuinuaQ" width={100} height={56} />
          <button className="dialog-close-btn" onClick={closeMenu} aria-label="Cerrar">
            <CloseIcon />
          </button>
        </div>
        <nav className="dialog-nav">
          <Link href="/cocina" onClick={closeMenu}>
            Carta <Arrow />
          </Link>
          <a href={homeAnchor("#reservas")} onClick={closeMenu}>
            Reservas <Arrow />
          </a>
          <a href={homeAnchor("#como-llegar")} onClick={closeMenu}>
            Cómo llegar <Arrow />
          </a>
          <a href={eventsUrl} onClick={closeMenu}>
            Eventos <Arrow />
          </a>
          <a href={lodgingUrl} onClick={closeMenu} target="_blank" rel="noopener noreferrer">
            Casitas QuinuaQ <Arrow diagonal />
          </a>
          <Link href="/historia" onClick={closeMenu}>
            Nuestra historia <Arrow />
          </Link>
        </nav>
        <div className="dialog-cta">
          <a href={homeAnchor("#reservas")} className="action action-solid" onClick={closeMenu}>
            Reservar mesa <Arrow diagonal />
          </a>
          <p className="dialog-info">
            Restaurante de 3 Tenedores · Lorenzayocc, Quinua, Ayacucho
          </p>
        </div>
      </dialog>
    </header>
  );
}

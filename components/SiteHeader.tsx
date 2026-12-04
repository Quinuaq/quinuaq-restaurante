"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { lodgingUrl } from "@/lib/site";
import { Arrow, CloseIcon } from "./Editorial";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Image
      src="/logo-quinuaq.png"
      alt="QuinuaQ Restaurante"
      width={120}
      height={68}
      priority
      className={`gloria-logo-img ${light ? "gloria-logo-light" : ""}`}
    />
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    dialogRef.current?.close();
    setMenuOpen(false);
  };

  // Al cambiar de página se cierra el menú; el evento onClose del <dialog> actualiza el estado.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  return (
    <header className="gloria-header">
      <div className="gloria-header-inner">
        {/* Brand Logo in natural colors */}
        <Link href="/" className="gloria-brand" aria-label="QuinuaQ Restaurante">
          <Image
            src="/logo-quinuaq.png"
            alt="QuinuaQ Restaurante"
            width={120}
            height={68}
            priority
            className="gloria-logo-img"
          />
        </Link>

        {/* Desktop Navigation — 1:1 with La Gloria del Campo */}
        <nav className="gloria-desktop-nav" aria-label="Navegación principal">
          <Link href="/cocina">CARTA</Link>
          <a href="#reservas">RESERVAS</a>
          <a href="#como-llegar">COMO LLEGAR</a>
          <a href={lodgingUrl} target="_blank" rel="noopener noreferrer" className="gloria-casitas-link">
            CASITAS ↗
          </a>
        </nav>

        {/* Right CTA Button & Mobile Toggle */}
        <div className="gloria-header-actions">
          <a href="#reservas" className="gloria-reservas-btn">
            Reservas
          </a>

          <button
            className="gloria-menu-toggle"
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
        className="gloria-mobile-dialog"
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
          <a href="#reservas" onClick={closeMenu}>
            Reservas <Arrow />
          </a>
          <a href="#como-llegar" onClick={closeMenu}>
            Cómo llegar <Arrow />
          </a>
          <a href={lodgingUrl} onClick={closeMenu} target="_blank" rel="noopener noreferrer">
            Casitas QuinuaQ <Arrow diagonal />
          </a>
          <Link href="/historia" onClick={closeMenu}>
            Nuestra historia <Arrow />
          </Link>
        </nav>
        <div className="dialog-cta">
          <a href="#reservas" className="action action-solid" onClick={closeMenu}>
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

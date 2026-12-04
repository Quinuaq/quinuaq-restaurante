"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { whatsapp } from "@/lib/site";

/** Zonas que ya tienen su propio botón de WhatsApp o enlaces al final: ahí el botón flotante se oculta para no taparlas. */
const ZONAS_SIN_FLOTANTE = "#reservas, .reservation-planner, .gloria-footer";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const zonas = document.querySelectorAll(ZONAS_SIN_FLOTANTE);
    if (!zonas.length || !("IntersectionObserver" in window)) return;
    const visibles = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
        setHidden(visibles.size > 0);
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    zonas.forEach((z) => io.observe(z));
    return () => {
      io.disconnect();
      setHidden(false);
    };
  }, [pathname]);

  return (
    <aside
      aria-label="Contacto rápido WhatsApp"
      className={`gloria-whatsapp-floating-wrap${hidden ? " is-hidden" : ""}`}
    >
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="gloria-whatsapp-float"
        aria-label="Reservar o consultar por WhatsApp"
        tabIndex={hidden ? -1 : undefined}
      >
        <span className="gloria-whatsapp-pulse" aria-hidden="true" />
        <svg
          viewBox="0 0 24 24"
          width="30"
          height="30"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.301-.15-1.78-.879-2.056-.98-.276-.1-.477-.15-.678.15-.2.301-.778.98-.954 1.18-.176.2-.351.226-.652.075-.301-.15-1.27-.468-2.42-1.493-.895-.798-1.5-1.783-1.675-2.084-.176-.3-.019-.463.132-.613.136-.134.301-.351.452-.527.15-.176.2-.301.301-.502.101-.2.05-.376-.025-.527-.075-.15-.678-1.634-.929-2.239-.245-.589-.494-.509-.678-.518l-.578-.01c-.2 0-.527.075-.803.376s-1.054 1.03-1.054 2.511c0 1.482 1.079 2.912 1.23 3.113.15.2 2.123 3.242 5.144 4.547.719.311 1.281.496 1.719.635.722.229 1.378.197 1.898.119.579-.087 1.78-.727 2.031-1.43.251-.703.251-1.305.176-1.43-.075-.126-.276-.201-.577-.351zM12 21.82c-1.8 0-3.565-.48-5.112-1.39l-.367-.218-3.801.996 1.014-3.706-.24-.381A9.774 9.774 0 0 1 2.2 12c0-5.404 4.396-9.8 9.8-9.8 2.618 0 5.079 1.02 6.93 2.871A9.748 9.748 0 0 1 21.8 12c0 5.404-4.396 9.82-9.8 9.82zm0-21.82C5.373 0 0 5.373 0 12c0 2.115.55 4.184 1.594 6.007L0 24l6.169-1.618A11.956 11.956 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
        </svg>
        <span className="gloria-whatsapp-tooltip">¿Reservar mesa? Escríbenos</span>
      </a>
    </aside>
  );
}

import Image from "next/image";
import Link from "next/link";
import { googleMaps, lodgingUrl, whatsapp } from "@/lib/site";
import { Arrow } from "./Editorial";

export function GloriaFooter() {
  return (
    <footer className="gloria-footer" aria-label="Pie de página QuinuaQ">
      <div className="gloria-container">
        {/* Brand Header */}
        <div className="gloria-footer-top">
          <Link href="/" className="gloria-footer-brand">
            <Image
              src="/logo-quinuaq.png"
              alt="QuinuaQ Restaurante"
              width={140}
              height={78}
              className="gloria-footer-logo"
            />
          </Link>
          <p className="gloria-footer-tagline">
            Cocina andina a la leña, hospitalidad de campo y formación comunitaria en el valle de Quinua, Ayacucho.
          </p>
        </div>

        {/* 2 Framed Info Boxes (1:1 with La Gloria del Campo) */}
        <div className="gloria-footer-boxes">
          {/* Box 1: Contáctenos */}
          <div className="gloria-footer-box">
            <h3 className="gloria-footer-box-title">Contáctenos</h3>
            <ul className="gloria-footer-box-list">
              <li>
                <span className="gloria-box-label">WhatsApp:</span>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                  +51 946 393 256
                </a>
              </li>
              <li>
                <span className="gloria-box-label">Teléfono:</span>
                <a href="tel:+51946393256">+51 946 393 256</a>
              </li>
              <li>
                <span className="gloria-box-label">Correo:</span>
                <a href="mailto:info.quinuaq@gmail.com">info.quinuaq@gmail.com</a>
              </li>
              <li>
                <span className="gloria-box-label">Ubicación:</span>
                <a href={googleMaps} target="_blank" rel="noopener noreferrer">
                  Lorenzayocc s/n, Quinua, Ayacucho
                </a>
              </li>
            </ul>
          </div>

          {/* Box 2: Horarios */}
          <div className="gloria-footer-box">
            <h3 className="gloria-footer-box-title">Horarios de Atención</h3>
            <ul className="gloria-footer-box-list">
              <li>
                <span className="gloria-box-label">Lunes y Miércoles a Domingo:</span>
                <strong>09:30 am – 05:00 pm</strong>
              </li>
              <li>
                <span className="gloria-box-label">Martes:</span>
                <span>Cerrado (Mantenimiento de huerto y fuegos)</span>
              </li>
              <li>
                <span className="gloria-box-label">Feriados y Fines de Semana:</span>
                <span>Atención normal previa reserva recomendada</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Icons Row in Terracotta Circles */}
        <div className="gloria-footer-social-row">
          <a
            href="https://www.instagram.com/quinuaq/"
            target="_blank"
            rel="noopener noreferrer"
            className="gloria-social-circle"
            aria-label="Instagram de QuinuaQ"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
          <a
            href="https://www.facebook.com/quinuaq/"
            target="_blank"
            rel="noopener noreferrer"
            className="gloria-social-circle"
            aria-label="Facebook de QuinuaQ"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.667 5H18V0h-3.808C10.595 0 9 1.582 9 4.615V8z" />
            </svg>
          </a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="gloria-social-circle"
            aria-label="WhatsApp directo con QuinuaQ"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M17.472 14.382c-.301-.15-1.78-.879-2.056-.98-.276-.1-.477-.15-.678.15-.2.301-.778.98-.954 1.18-.176.2-.351.226-.652.075-.301-.15-1.27-.468-2.42-1.493-.895-.798-1.5-1.783-1.675-2.084-.176-.3-.019-.463.132-.613.136-.134.301-.351.452-.527.15-.176.2-.301.301-.502.101-.2.05-.376-.025-.527-.075-.15-.678-1.634-.929-2.239-.245-.589-.494-.509-.678-.518l-.578-.01c-.2 0-.527.075-.803.376s-1.054 1.03-1.054 2.511c0 1.482 1.079 2.912 1.23 3.113.15.2 2.123 3.242 5.144 4.547.719.311 1.281.496 1.719.635.722.229 1.378.197 1.898.119.579-.087 1.78-.727 2.031-1.43.251-.703.251-1.305.176-1.43-.075-.126-.276-.201-.577-.351zM12 21.82c-1.8 0-3.565-.48-5.112-1.39l-.367-.218-3.801.996 1.014-3.706-.24-.381A9.774 9.774 0 0 1 2.2 12c0-5.404 4.396-9.8 9.8-9.8 2.618 0 5.079 1.02 6.93 2.871A9.748 9.748 0 0 1 21.8 12c0 5.404-4.396 9.82-9.8 9.82zm0-21.82C5.373 0 0 5.373 0 12c0 2.115.55 4.184 1.594 6.007L0 24l6.169-1.618A11.956 11.956 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
            </svg>
          </a>
          <a
            href={googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="gloria-social-circle"
            aria-label="Google Maps QuinuaQ"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </a>
        </div>

        {/* Bottom Legal & Casitas Link */}
        <div className="gloria-footer-bottom">
          <p>© {new Date().getFullYear()} QuinuaQ Restaurante. Todos los derechos reservados.</p>
          <div className="gloria-footer-links">
            <a href="https://www.mamaalice.org/" target="_blank" rel="noopener noreferrer">
              Mama Alice Perú <Arrow diagonal />
            </a>
            <a href={lodgingUrl} target="_blank" rel="noopener noreferrer">
              Casitas QuinuaQ (Hospedaje) <Arrow diagonal />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

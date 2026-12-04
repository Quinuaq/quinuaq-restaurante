import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" className={diagonal ? "arrow diagonal" : "arrow"}><path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.4" /></svg>;
}
export function CloseIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="m6 6 12 12M6 18 18 6" stroke="currentColor" strokeWidth="1.5" /></svg>;
}
export function Photo({ src, alt, className = "", priority = false, sizes = "(max-width: 760px) 100vw, 50vw", position }: { src: string; alt: string; className?: string; priority?: boolean; sizes?: string; position?: string }) {
  return <div className={`photo ${className}`}><Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={position ? { objectPosition: position } : undefined} /></div>;
}
export function Action({ href, children, variant = "solid", external = false }: { href: string; children: ReactNode; variant?: "solid" | "light" | "outline" | "text"; external?: boolean }) {
  const content = <>{children}<Arrow diagonal={external} /></>;
  return external ? <a className={`action action-${variant}`} href={href} target="_blank" rel="noopener noreferrer">{content}</a> : <Link className={`action action-${variant}`} href={href}>{content}</Link>;
}
export function VisitInvitation() {
  return <section className="visit-invitation"><div className="wrap invitation-inner"><h2 data-reveal="title">Te esperamos<br />en Quinua</h2><div data-reveal="copy"><p>Consulta una mesa, coordina una celebración o encuentra la ruta al restaurante. Nuestro equipo te ayudará a preparar tu visita.</p><Action href="/visitanos#reservar-mesa" variant="light">Preparar mi visita</Action></div></div></section>;
}

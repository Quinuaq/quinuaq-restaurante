"use client";
import { useState } from "react";
import { Action, Photo } from "./Editorial";
import { whatsapp } from "@/lib/site";

const celebration = `${whatsapp.split("?")[0]}?text=${encodeURIComponent("Hola QuinuaQ, quisiera consultar las opciones para una celebración. ¿Podrían ayudarme con los detalles?")}`;

const moments = [
  { label: "Almuerzos", title: "Almorzar en Quinua", text: "Consulta nuestra carta y elige una mesa en el restaurante. Atendemos de 9:30 a. m. a 5:00 p. m., excepto los martes.", image: "/images/b65268_img1f.jpg", alt: "Una sopa de QuinuaQ servida frente al valle", href: "/cocina", action: "Explorar la cocina", position: "center 60%" },
  { label: "Celebraciones", title: "Celebraciones privadas", text: "Matrimonios, cumpleaños y encuentros de grupo. Cuéntanos qué tienes en mente y preparemos juntos los detalles.", image: "/images/b108397_img1f.jpg", alt: "Una pareja celebrando su matrimonio frente al restaurante QuinuaQ", href: celebration, action: "Consultar mi celebración", position: "center 48%" },
  { label: "Visitas en familia", title: "El mirador de QuinuaQ", text: "El mirador con forma de corazón y nuestra terraza forman parte de la visita. Conoce los espacios del restaurante antes de venir.", image: "/images/b65272_img1f.jpg", alt: "Una familia en el mirador con forma de corazón de QuinuaQ", href: "/experiencia", action: "Conocer el lugar", position: "center 46%" },
];
export function DiningMoments() {
  const [active, setActive] = useState(0);
  const moment = moments[active];
  return <section className="moments wrap" aria-labelledby="moments-title">
    <div className="moments-heading"><h2 id="moments-title" data-reveal="title">Visitas y celebraciones</h2><p data-reveal="copy">Almuerzos en el campo, encuentros familiares y eventos privados.</p></div>
    <div className="moment-choices" role="group" aria-label="Elige tu experiencia">{moments.map((item, index) => <button type="button" key={item.label} onClick={() => setActive(index)} aria-pressed={active === index} aria-controls="moment-content">{item.label}</button>)}</div>
    <div className="moment-stage" id="moment-content" aria-live="polite" aria-atomic="true"><div key={moment.image} className="moment-photo"><Photo src={moment.image} alt={moment.alt} position={moment.position} /></div><div className="moment-copy" key={moment.title}><h3>{moment.title}</h3><p>{moment.text}</p><Action href={moment.href} external={moment.href.startsWith("https")} variant="text">{moment.action}</Action></div></div>
  </section>;
}

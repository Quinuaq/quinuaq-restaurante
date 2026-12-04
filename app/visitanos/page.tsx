import type { Metadata } from "next";
import { Action, Arrow, Photo } from "@/components/Editorial";
import { googleMaps, lodgingUrl } from "@/lib/site";
import { ReservationPlanner } from "@/components/ReservationPlanner";
export const metadata: Metadata = { alternates: { canonical: "/visitanos" },
  title: "Visítanos y reservas",
  description:
    "Reserva tu mesa, consulta los horarios y encuentra la ruta a QuinuaQ en Lorenzayocc, Quinua, Ayacucho.",
};
export default function Visitanos() {
  return (
    <main className="visit-page">
      <section className="visit-opening wrap">
        <div>
          <h1>
            Tu próxima mesa,
            <br />
            en Quinua.
          </h1>
          <p>
            Te esperamos en el campo, frente al valle. Escríbenos para coordinar
            tu mesa o contarnos qué quieres celebrar.
          </p>
          <div className="actions">
            <Action href="#reservar-mesa">Preparar mi reserva</Action>
            <Action href="tel:+51946393256" variant="text">
              Llamar
            </Action>
          </div>
          <p className="reservation-note">
            La reserva queda confirmada cuando nuestro equipo te responda.
          </p>
        </div>
        <Photo
          src="/images/b65272_img3f.jpg"
          alt="Una mesa preparada para recibirte en QuinuaQ"
          priority
          position="center 50%"
        />
      </section>
      <section
        className="visit-facts wrap"
        aria-label="Información de la visita"
      >
        <div>
          <h2 data-reveal="title">Quinua, Ayacucho</h2>
          <p>
            Jr. 9 de Diciembre s/n
            <br />
            Comunidad de Lorenzayocc
          </p>
          <a
            href={googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            Abrir Google Maps <Arrow diagonal />
          </a>
        </div>
        <div>
          <h2 data-reveal="title">9:30 a. m. — 5:00 p. m.</h2>
          <p>
            Lunes y miércoles a domingo.
            <br />
            Los martes descansamos.
          </p>
          <p className="muted">
            Para feriados y eventos, consulta antes de venir.
          </p>
        </div>
        <div>
          <h2 data-reveal="title">Será un gusto recibirte.</h2>
          <a href="tel:+51946393256">+51 946 393 256</a>
          <a href="mailto:info.quinuaq@gmail.com">info.quinuaq@gmail.com</a>
        </div>
      </section>
      <section className="route-section wrap">
        <a
          className="route-map"
          href={googleMaps}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ver la ubicación de QuinuaQ en Google Maps"
        >
          <Photo src="/images/b74644_img1f.jpg" alt="El camino hacia QuinuaQ" />
          <span>
            Ver ubicación en Google Maps <Arrow diagonal />
          </span>
        </a>
        <div>
          <h2 data-reveal="title">
            Nos vemos
            <br />
            en Lorenzayocc.
          </h2>
          <p>
            Abre la ubicación para planear tu ruta desde la plaza de Quinua. Si
            necesitas orientación, nuestro equipo te ayudará por WhatsApp.
          </p>
          <Action href={googleMaps} external>
            Cómo llegar
          </Action>
        </div>
      </section>
      <ReservationPlanner />
      <section className="visit-questions wrap">
        <div>
          <h2 data-reveal="title">
            Antes de venir.
          </h2>
        </div>
        <div className="faq-list">
          <details>
            <summary>
              ¿Cómo reservo una mesa?<span aria-hidden="true">+</span>
            </summary>
            <p>
              Escríbenos por WhatsApp con la fecha, la hora y el número de
              personas. Nuestro equipo te responderá para confirmar la
              disponibilidad y tu reserva.
            </p>
          </details>
          <details>
            <summary>
              ¿Puedo organizar una celebración?<span aria-hidden="true">+</span>
            </summary>
            <p>
              Sí. Cuéntanos la fecha, el número de invitados y el tipo de
              encuentro. Te ayudaremos a conocer las opciones disponibles.
            </p>
          </details>
          <details>
            <summary>
              ¿Y si tengo una restricción alimentaria?
              <span aria-hidden="true">+</span>
            </summary>
            <p>
              Indícanos las alergias o restricciones de tu grupo al reservar. Te
              orientaremos sobre los platos que podemos ofrecerte.
            </p>
          </details>
          <details>
            <summary>
              ¿Puedo quedarme a dormir?<span aria-hidden="true">+</span>
            </summary>
            <p>
              Conoce las opciones y consulta tu estancia en{" "}
              <a href={lodgingUrl}>Casitas QuinuaQ</a>. Las reservas de
              alojamiento se coordinan por separado.
            </p>
          </details>
        </div>
      </section>
    </main>
  );
}

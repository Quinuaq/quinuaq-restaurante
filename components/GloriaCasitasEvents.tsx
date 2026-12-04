import Image from "next/image";
import { lodgingUrl } from "@/lib/site";
import { Arrow } from "./Editorial";

export function GloriaCasitasEvents() {
  return (
    <section className="gloria-section gloria-crossover-section" aria-label="Casitas y Propósito QuinuaQ">
      <div className="gloria-container">
        <span className="gloria-kicker">EXPERIENCIA INTEGRAL</span>
        <h2 className="gloria-heading-center">
          Más allá de la mesa: <span className="gloria-accent">Valle & Propósito</span>
        </h2>
        <p className="gloria-sub-center">
          Descubre el hospedaje campestre de QuinuaQ y nuestro centro de formación culinaria comunitaria.
        </p>

        <div className="gloria-crossover-grid">
          {/* Card 1: Casitas QuinuaQ */}
          <div className="gloria-crossover-card">
            <div className="gloria-crossover-media" style={{ position: "relative" }}>
              <Image
                src="/images/atardecer-corazon-quinuaq.png"
                alt="Casitas QuinuaQ al atardecer frente a los Andes"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="gloria-card-img"
              />
              <span className="gloria-crossover-badge">Hospedaje Boutique</span>
            </div>
            <div className="gloria-crossover-body">
              <span className="gloria-kicker-sm">ALOJAMIENTO DE CAMPO</span>
              <h3 className="gloria-crossover-title">Casitas QuinuaQ</h3>
              <p className="gloria-crossover-desc">
                Suites de campo con chimeneas ecológicas, tina panorámica, ventanales a los queñuales y desayuno de campo incluido. El refugio perfecto para desconectar en Ayacucho.
              </p>
              <a
                href={lodgingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gloria-btn-solid"
              >
                Explorar Casitas QuinuaQ <Arrow diagonal />
              </a>
            </div>
          </div>

          {/* Card 2: Mama Alice & Escuela */}
          <div className="gloria-crossover-card">
            <div className="gloria-crossover-media" style={{ position: "relative" }}>
              <Image
                src="/images/b100259_img1f.jpg"
                alt="Jóvenes en formación culinaria en QuinuaQ y Mama Alice"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="gloria-card-img"
              />
              <span className="gloria-crossover-badge">Impacto Social</span>
            </div>
            <div className="gloria-crossover-body">
              <span className="gloria-kicker-sm">PROPÓSITO & COMUNIDAD</span>
              <h3 className="gloria-crossover-title">Restaurante & Escuela</h3>
              <p className="gloria-crossover-desc">
                En alianza con la ONG Mama Alice, brindamos educación técnica en cocina profesional, panadería a la leña y servicio a jóvenes de Quinua, creando oportunidades de desarrollo real.
              </p>
              <div className="gloria-crossover-actions">
                <a
                  href="https://www.mamaalice.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gloria-btn-solid"
                >
                  Conoce Mama Alice <Arrow diagonal />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { lodgingUrl } from "@/lib/site";
import { Arrow } from "./Editorial";

export function QqValleProposito() {
  return (
    <section className="qq-section qq-crossover-section" aria-label="Casitas y Propósito QuinuaQ">
      <div className="qq-container">
        <span className="qq-kicker">EXPERIENCIA INTEGRAL</span>
        <h2 className="qq-heading-center">
          Más allá de la mesa: <span className="qq-accent">Valle & Propósito</span>
        </h2>
        <p className="qq-sub-center">
          Descubre el hospedaje campestre de QuinuaQ y nuestro centro de formación culinaria comunitaria.
        </p>

        <div className="qq-crossover-grid">
          {/* Card 1: Casitas QuinuaQ */}
          <div className="qq-crossover-card">
            <div className="qq-crossover-media" style={{ position: "relative" }}>
              <Image
                src="/images/atardecer-corazon-quinuaq.png"
                alt="Casitas QuinuaQ al atardecer frente a los Andes"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="qq-card-img"
              />
              <span className="qq-crossover-badge">Hospedaje Boutique</span>
            </div>
            <div className="qq-crossover-body">
              <span className="qq-kicker-sm">ALOJAMIENTO DE CAMPO</span>
              <h3 className="qq-crossover-title">Casitas QuinuaQ</h3>
              <p className="qq-crossover-desc">
                Casitas de campo y habitaciones independientes con chimenea, ventanales hacia los queñuales y desayuno andino incluido. El refugio ideal para desconectar en Quinua, Ayacucho.
              </p>
              <a
                href={lodgingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="qq-btn-solid"
              >
                Explorar Casitas QuinuaQ <Arrow diagonal />
              </a>
            </div>
          </div>

          {/* Card 2: Mama Alice & Escuela */}
          <div className="qq-crossover-card">
            <div className="qq-crossover-media" style={{ position: "relative" }}>
              <Image
                src="/images/b100259_img1f.jpg"
                alt="Jóvenes en formación culinaria en QuinuaQ y Mama Alice"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="qq-card-img"
              />
              <span className="qq-crossover-badge">Impacto Social</span>
            </div>
            <div className="qq-crossover-body">
              <span className="qq-kicker-sm">PROPÓSITO & COMUNIDAD</span>
              <h3 className="qq-crossover-title">Restaurante & Escuela</h3>
              <p className="qq-crossover-desc">
                En alianza con la ONG Mama Alice, brindamos educación técnica en cocina profesional, panadería a la leña y servicio a jóvenes de Quinua, creando oportunidades de desarrollo real.
              </p>
              <div className="qq-crossover-actions">
                <a
                  href="https://www.mamaalice.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="qq-btn-solid"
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

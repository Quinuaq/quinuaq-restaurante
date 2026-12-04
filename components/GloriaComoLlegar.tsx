import { googleMaps } from "@/lib/site";
import { Arrow } from "./Editorial";

export function GloriaComoLlegar() {
  return (
    <section className="gloria-section gloria-llegar-section" id="como-llegar" aria-labelledby="llegar-title">
      <div className="gloria-container">
        <span className="gloria-kicker">UBICACIÓN</span>
        <h2 id="llegar-title" className="gloria-heading-center">
          Ubica <span className="gloria-accent">QuinuaQ Restaurante</span>
        </h2>
        <p className="gloria-sub-center">
          Ubicados en Lorenzayocc, a 35 minutos de Huamanga por carretera asfaltada y a solo 5 minutos del Obelisco de la Pampa de Ayacucho.
        </p>

        <div className="gloria-llegar-cards">
          {/* Google Maps Card */}
          <div className="gloria-service-card">
            <div className="gloria-service-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h3 className="gloria-service-title">Google Maps</h3>
            <p className="gloria-service-desc">
              Navegación precisa paso a paso con fotos del desvío en Lorenzayocc y tiempos estimados desde Ayacucho.
            </p>
            <a
              href={googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="gloria-btn-solid"
            >
              Ir ahora <Arrow diagonal />
            </a>
          </div>

          {/* Waze Card */}
          <div className="gloria-service-card">
            <div className="gloria-service-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-1.1 0-2 .9-2 2v7c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <circle cx="17" cy="17" r="2" />
              </svg>
            </div>
            <h3 className="gloria-service-title">Waze</h3>
            <p className="gloria-service-desc">
              Alertas de ruta en tiempo real y trayecto directo para vehículos particulares y grupos hacia Quinua.
            </p>
            <a
              href="https://waze.com/ul?q=QuinuaQ%20Restaurante%20Quinua"
              target="_blank"
              rel="noopener noreferrer"
              className="gloria-btn-solid"
            >
              Ir ahora <Arrow diagonal />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { googleMaps } from "@/lib/site";
import { Arrow } from "./Editorial";

export function DirectionsSection() {
  return (
    <section className="directions-section wrap" aria-labelledby="directions-heading">
      <div className="directions-header">
        <span className="section-eyebrow">UBICACIÓN & LLEGADA</span>
        <h2 id="directions-heading" className="directions-heading">
          Ubica <span className="text-terracotta">QuinuaQ Restaurante</span>
        </h2>
        <p className="directions-sub">
          Ubicados en Lorenzayocc, a 35 minutos de Huamanga por carretera asfaltada, a solo 5 minutos del Obelisco de la Pampa de Ayacucho.
        </p>
      </div>

      <div className="directions-cards">
        {/* Card Google Maps */}
        <div className="nav-service-card">
          <div className="nav-service-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <h3 className="nav-service-title">Google Maps</h3>
          <p className="nav-service-text">
            Navegación precisa con fotos del desvío en Lorenzayocc y tiempos de viaje estimados desde el centro de Ayacucho.
          </p>
          <a
            href={googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-service-btn"
          >
            Abrir en Google Maps <Arrow diagonal />
          </a>
        </div>

        {/* Card Waze */}
        <div className="nav-service-card">
          <div className="nav-service-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-1.1 0-2 .9-2 2v7c0 .6.4 1 1 1h2" />
              <circle cx="7" cy="17" r="2" />
              <circle cx="17" cy="17" r="2" />
            </svg>
          </div>
          <h3 className="nav-service-title">Waze</h3>
          <p className="nav-service-text">
            Alertas de tráfico en tiempo real y la ruta directa recomendada para vehículos particulares hacia Quinua.
          </p>
          <a
            href="https://waze.com/ul?q=QuinuaQ%20Restaurante%20Quinua"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-service-btn"
          >
            Abrir en Waze <Arrow diagonal />
          </a>
        </div>
      </div>
    </section>
  );
}

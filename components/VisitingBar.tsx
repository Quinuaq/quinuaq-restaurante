import { googleMaps } from "@/lib/site";
import { Arrow } from "./Editorial";

export function VisitingBar() {
  return (
    <section className="visiting-bar-section wrap" aria-label="Información práctica y horarios">
      <div className="visiting-bar-grid">
        {/* Col 1: Horarios */}
        <div className="visiting-bar-card">
          <span className="visiting-kicker">HORARIOS DE ATENCIÓN</span>
          <h3 className="visiting-title">Lunes y Miércoles a Domingo</h3>
          <p className="visiting-detail">
            <span className="highlight-tag">09:30 a. m. a 5:00 p. m.</span>
            <small>Martes cerrado por mantenimiento de huerto y cocina</small>
          </p>
        </div>

        {/* Col 2: Ubicación & Navegación */}
        <div className="visiting-bar-card">
          <span className="visiting-kicker">UBICACIÓN EN EL VALLE</span>
          <h3 className="visiting-title">Lorenzayocc s/n, Distrito de Quinua</h3>
          <div className="visiting-actions">
            <a 
              href={googleMaps} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="quick-nav-link"
            >
              Google Maps <Arrow diagonal />
            </a>
            <a 
              href="https://waze.com/ul?q=QuinuaQ%20Restaurante%20Quinua" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="quick-nav-link"
            >
              Waze <Arrow diagonal />
            </a>
          </div>
        </div>

        {/* Col 3: Carta */}
        <div className="visiting-bar-card">
          <span className="visiting-kicker">CARTA COMPLETA</span>
          <h3 className="visiting-title">Cocina tradicional & contemporánea</h3>
          <p className="visiting-detail">
            <a 
              href="/menu-quinuaq.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="pdf-link-btn"
            >
              Consultar carta en PDF <Arrow diagonal />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

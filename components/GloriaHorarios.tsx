import { googleMaps } from "@/lib/site";
import { Arrow } from "./Editorial";

export function GloriaHorarios() {
  return (
    <section className="gloria-section gloria-horarios-section" id="horarios" aria-labelledby="horarios-title">
      <div className="gloria-container">
        <span className="gloria-kicker">VISÍTANOS</span>
        <h2 id="horarios-title" className="gloria-heading-center">
          Horarios de <span className="gloria-accent">Atención</span>
        </h2>

        <div className="gloria-horarios-card">
          <p className="gloria-horarios-time">
            lunes y miércoles a domingo 09:30 – 17:00
          </p>
          <p className="gloria-horarios-note">
            Atención de lunes y miércoles a domingo · Martes cerrado por mantenimiento de huerto y fuegos
          </p>
          <div className="gloria-horarios-links">
            <a href="/menu-quinuaq.pdf" target="_blank" rel="noopener noreferrer" className="gloria-link-pill">
              Consultar carta en PDF <Arrow diagonal />
            </a>
            <a href={googleMaps} target="_blank" rel="noopener noreferrer" className="gloria-link-pill">
              Lorenzayocc, Quinua <Arrow diagonal />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

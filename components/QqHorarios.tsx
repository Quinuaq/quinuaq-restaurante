import { googleMaps } from "@/lib/site";
import { Arrow } from "./Editorial";

export function QqHorarios() {
  return (
    <section className="qq-section qq-horarios-section" id="horarios" aria-labelledby="horarios-title">
      <div className="qq-container">
        <span className="qq-kicker">VISÍTANOS</span>
        <h2 id="horarios-title" className="qq-heading-center">
          Horarios de <span className="qq-accent">Atención</span>
        </h2>

        <div className="qq-horarios-card">
          <p className="qq-horarios-time">
            lunes y miércoles a domingo 09:30 – 17:00
          </p>
          <p className="qq-horarios-note">
            Atención de lunes y miércoles a domingo · Martes cerrado por mantenimiento de huerto y fuegos
          </p>
          <div className="qq-horarios-links">
            <a href="/menu-quinuaq.pdf" target="_blank" rel="noopener noreferrer" className="qq-link-pill">
              Consultar carta en PDF <Arrow diagonal />
            </a>
            <a href={googleMaps} target="_blank" rel="noopener noreferrer" className="qq-link-pill">
              Lorenzayocc, Quinua <Arrow diagonal />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

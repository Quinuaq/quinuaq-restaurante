import { awardSource, googleReviews } from "@/lib/site";
import { Arrow } from "./Editorial";

export function ReputationBadges() {
  return (
    <section className="reputation-section wrap" aria-label="Reconocimientos y distinciones">
      <div className="reputation-grid">
        {/* Badge 1: 3 Tenedores */}
        <div className="badge-card">
          <div className="badge-rank">3 TENEDORES</div>
          <h4 className="badge-heading">Categoría Turística Oficial</h4>
          <p className="badge-text">Categoría turística del restaurante.</p>
        </div>

        {/* Badge 2: Perú Mucho Gusto */}
        <div className="badge-card">
          <div className="badge-rank">PROMPERÚ</div>
          <h4 className="badge-heading">Perú, Mucho Gusto Tacna 2026</h4>
          <p className="badge-text">
            Reconocimiento por su modelo de gastronomía regenerativa y su compromiso con la formación social.
          </p>
          <a
            href={awardSource}
            target="_blank"
            rel="noopener noreferrer"
            className="badge-link"
          >
            Ver distinción <Arrow diagonal />
          </a>
        </div>

        {/* Badge 3: Opiniones de Comensales */}
        <div className="badge-card">
          <div className="badge-rank">GOOGLE</div>
          <h4 className="badge-heading">Opiniones de Comensales</h4>
          <p className="badge-text">Lee lo que cuentan quienes ya nos visitaron.</p>
          <a href={googleReviews} target="_blank" rel="noopener noreferrer" className="badge-link">
            Ver reseñas <Arrow diagonal />
          </a>
        </div>
      </div>
    </section>
  );
}

import { awardSource, fodorsSource, googleReviews } from "@/lib/site";
import { Arrow } from "./Editorial";

/**
 * Opiniones y reconocimientos.
 * Antes había reseñas escritas a mano, una calificación "4.9 · +380 opiniones" y
 * "TripAdvisor Recomienda" sin respaldo. Ahora solo se muestran distinciones con
 * fuente verificable y se enlazan las reseñas reales de Google.
 */
const distinctions = [
  {
    title: "Restaurante 3 Tenedores",
    detail: "Categoría turística del restaurante.",
  },
  {
    title: "Reconocimiento PROMPERÚ",
    detail: "Perú, Mucho Gusto Tacna 2026: gastronomía regenerativa y formación social.",
    href: awardSource,
  },
  {
    title: "Fodor's Choice",
    detail: "Recomendado por la guía de viajes Fodor's en Quinua.",
    href: fodorsSource,
  },
];

export function QqOpiniones() {
  return (
    <section className="qq-section qq-reviews-section" id="opiniones" aria-labelledby="opiniones-title">
      <div className="qq-container">
        <span className="qq-kicker">OPINIONES Y RECONOCIMIENTOS</span>
        <h2 id="opiniones-title" className="qq-heading-center">
          Lo que dicen <span className="qq-accent">de QuinuaQ</span>
        </h2>
        <p className="qq-sub-center">
          Las opiniones de nuestros comensales están publicadas en Google. Léelas sin filtros antes de tu visita.
        </p>

        <div className="qq-reviews-grid">
          {distinctions.map((item) => (
            <div key={item.title} className="qq-review-card">
              <p className="qq-review-text">
                <strong>{item.title}</strong>
              </p>
              <div className="qq-review-author">
                <span>{item.detail}</span>
                {item.href && (
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    Ver fuente <Arrow diagonal />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="qq-reviews-cta">
          <a href={googleReviews} target="_blank" rel="noopener noreferrer" className="qq-btn-outline-dark">
            Leer las reseñas en Google Maps <Arrow diagonal />
          </a>
        </div>
      </div>
    </section>
  );
}

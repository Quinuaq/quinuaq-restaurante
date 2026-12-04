/** Nota de la casa. Antes mostraba una cita atribuida a un cliente sin fuente verificable. */
export function ClientQuote() {
  return (
    <section className="quote-section wrap" aria-label="Nuestra cocina">
      <div className="quote-card">
        <span className="quote-mark" aria-hidden="true">“</span>
        <p className="quote-text">
          Cocina de campo a la leña, con productos de Quinua y un equipo de jóvenes que se forma junto a Mama Alice.
        </p>
        <div className="quote-author">
          <strong>La cocina de QuinuaQ</strong>
          <span>LORENZAYOCC · QUINUA</span>
        </div>
      </div>
    </section>
  );
}

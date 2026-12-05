import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./Editorial";

export function MenuShowcase() {
  return (
    <section className="menu-showcase wrap" aria-labelledby="menu-showcase-title">
      <div className="menu-showcase-grid">
        {/* Left Column: Editorial Card */}
        <div className="menu-teaser-card">
          <span className="section-eyebrow">NUESTRO MENÚ</span>
          <h2 id="menu-showcase-title" className="menu-teaser-headline">
            Hecho por las mejores manos en el campo de Quinua.
          </h2>
          <p className="menu-teaser-copy">
            La quinua orgánica, la trucha andina y las papas nativas tienen un lugar de honor en nuestra mesa. Recetas ancestrales del valle fusionadas con técnica contemporánea e ingredientes de nuestra propia huerta.
          </p>

          <dl className="featured-dish-list">
            <div className="dish-item">
              <dt>Chaufa de quinua</dt>
              <dd>Langostinos, filete de trucha y verduras orientales al wok.</dd>
            </div>
            <div className="dish-item">
              <dt>Lomo saltado a la leña</dt>
              <dd>Lomo fino, cebollas moradas, tomate y papas nativas crocantes.</dd>
            </div>
            <div className="dish-item">
              <dt>Trucha al curry andino</dt>
              <dd>Leche de coco, ajonjolí tostado y arroz aromatizado.</dd>
            </div>
          </dl>

          <Link href="/cocina" className="menu-primary-btn">
            Explorar la carta completa <Arrow />
          </Link>
        </div>

        {/* Right Column: 2x2 Photo Collage (referencia: restaurantes campestres) */}
        <div className="menu-photo-collage" aria-hidden="true">
          <figure className="collage-item collage-item-1">
            <Image
              src="/images/b66433_img1f.jpg"
              alt="Chaufa de quinua servido en la terraza de QuinuaQ"
              fill
              sizes="(max-width: 900px) 100vw, 35vw"
              className="collage-img"
            />
            <span className="collage-caption">Chaufa de quinua y langostinos</span>
          </figure>

          <figure className="collage-item collage-item-2">
            <Image
              src="/images/b65272_img3f.jpg"
              alt="Mesa de QuinuaQ con vista al valle"
              fill
              sizes="(max-width: 900px) 100vw, 35vw"
              className="collage-img"
            />
            <span className="collage-caption">Almuerzo frente a los Andes</span>
          </figure>

          <figure className="collage-item collage-item-3">
            <Image
              src="/images/b100259_img1f.jpg"
              alt="Cocineros en la cocina a la leña de QuinuaQ"
              fill
              sizes="(max-width: 900px) 100vw, 35vw"
              className="collage-img"
            />
            <span className="collage-caption">Fuegos y horno de barro</span>
          </figure>

          <figure className="collage-item collage-item-4">
            <Image
              src="/images/atardecer-corazon-quinuaq.png"
              alt="Terraza al atardecer en QuinuaQ"
              fill
              sizes="(max-width: 900px) 100vw, 35vw"
              className="collage-img"
            />
            <span className="collage-caption">Atardecer en la terraza</span>
          </figure>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./Editorial";

export function GloriaMenu() {
  return (
    <section className="gloria-section gloria-menu-section" id="menu" aria-labelledby="gloria-menu-title">
      <div className="gloria-container">
        <div className="gloria-menu-layout">
          {/* Left Column: Narrative & CTA */}
          <div className="gloria-menu-copy">
            <span className="gloria-kicker">NUESTRO MENÚ</span>
            <h2 id="gloria-menu-title" className="gloria-menu-headline">
              Hecho por las mejores manos. No te lo puedes perder.
            </h2>
            <p className="gloria-menu-desc">
              La quinua orgánica, la trucha andina y las papas nativas tienen un lugar de honor en nuestra mesa. Recetas tradicionales del valle preparadas a la leña con insumos de nuestro propio huerto y de productores locales de Quinua.
            </p>

            <div className="gloria-menu-dishes">
              <div className="gloria-dish-row">
                <strong>Chaufa de quinua</strong>
                <span>Langostinos, filete de trucha y verduras al wok.</span>
              </div>
              <div className="gloria-dish-row">
                <strong>Lomo saltado a la leña</strong>
                <span>Lomo fino, cebollas moradas y papas nativas crocantes.</span>
              </div>
              <div className="gloria-dish-row">
                <strong>Trucha al curry andino</strong>
                <span>Leche de coco, ajonjolí tostado y arroz aromatizado.</span>
              </div>
            </div>

            <Link href="/cocina" className="gloria-btn-solid">
              Ver Menú <Arrow />
            </Link>
          </div>

          {/* Columna derecha: dos fotos y nota de la casa */}
          <div className="gloria-menu-visuals">
            <div className="gloria-duo-photos">
              <figure className="gloria-photo-box">
                <Image
                  src="/images/b66433_img1f.jpg"
                  alt="Chaufa de quinua y platos peruanos en QuinuaQ"
                  width={340}
                  height={240}
                  className="gloria-img-cover"
                />
              </figure>
              <figure className="gloria-photo-box">
                <Image
                  src="/images/b65272_img3f.jpg"
                  alt="Mesa de campo frente al valle de Quinua"
                  width={340}
                  height={240}
                  className="gloria-img-cover"
                />
              </figure>
            </div>

            {/* Nota de la casa (antes era una cita atribuida a un cliente sin fuente) */}
            <div className="gloria-quote-card">
              <span className="gloria-quote-icon" aria-hidden="true">“</span>
              <p className="gloria-quote-text">
                Cocina de campo a la leña, con productos de Quinua y un equipo de jóvenes que se forma junto a Mama
                Alice.
              </p>
              <div className="gloria-quote-author">
                <strong>La cocina de QuinuaQ</strong>
                <span>LORENZAYOCC · QUINUA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

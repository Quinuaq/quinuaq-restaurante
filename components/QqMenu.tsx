import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./Editorial";

export function QqMenu() {
  return (
    <section className="qq-section qq-menu-section" id="menu" aria-labelledby="qq-menu-title">
      <div className="qq-container">
        <div className="qq-menu-layout">
          {/* Left Column: Narrative & CTA */}
          <div className="qq-menu-copy">
            <span className="qq-kicker">NUESTRO MENÚ</span>
            <h2 id="qq-menu-title" className="qq-menu-headline">
              Hecho por las mejores manos. No te lo puedes perder.
            </h2>
            <p className="qq-menu-desc">
              La quinua orgánica, la trucha andina y las papas nativas tienen un lugar de honor en nuestra mesa. Recetas tradicionales del valle preparadas a la leña con insumos de nuestro propio huerto y de productores locales de Quinua.
            </p>

            <div className="qq-menu-dishes">
              <div className="qq-dish-row">
                <strong>Chaufa de quinua</strong>
                <span>Langostinos, filete de trucha y verduras al wok.</span>
              </div>
              <div className="qq-dish-row">
                <strong>Lomo saltado a la leña</strong>
                <span>Lomo fino, cebollas moradas y papas nativas crocantes.</span>
              </div>
              <div className="qq-dish-row">
                <strong>Trucha al curry andino</strong>
                <span>Leche de coco, ajonjolí tostado y arroz aromatizado.</span>
              </div>
            </div>

            <Link href="/cocina" className="qq-btn-solid">
              Ver Menú <Arrow />
            </Link>
          </div>

          {/* Columna derecha: dos fotos y nota de la casa */}
          <div className="qq-menu-visuals">
            <div className="qq-duo-photos">
              <figure className="qq-photo-box">
                <Image
                  src="/images/b66433_img1f.jpg"
                  alt="Chaufa de quinua y platos peruanos en QuinuaQ"
                  width={340}
                  height={240}
                  className="qq-img-cover"
                />
              </figure>
              <figure className="qq-photo-box">
                <Image
                  src="/images/b65272_img3f.jpg"
                  alt="Mesa de campo frente al valle de Quinua"
                  width={340}
                  height={240}
                  className="qq-img-cover"
                />
              </figure>
            </div>

            {/* Nota de la casa (antes era una cita atribuida a un cliente sin fuente) */}
            <div className="qq-quote-card">
              <span className="qq-quote-icon" aria-hidden="true">“</span>
              <p className="qq-quote-text">
                Cocina de campo a la leña, con productos de Quinua y un equipo de jóvenes que se forma junto a Mama
                Alice.
              </p>
              <div className="qq-quote-author">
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

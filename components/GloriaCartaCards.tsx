import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./Editorial";

const categories = [
  {
    title: "Desayunos de Campo",
    desc: "Café de especialidad ayacuchano, panes a la leña, quesos andinos y huevos de corral.",
    image: "/images/b100259_img1f.jpg",
    action: "/cocina#desayunos",
  },
  {
    title: "Carta de Campo & Fuegos",
    desc: "Chaufa de quinua, lomo saltado a la leña, trucha al curry andino y lechón crocante.",
    image: "/images/b66433_img1f.jpg",
    action: "/cocina#fondos",
  },
  {
    title: "Vinos & Maridaje",
    desc: "Etiquetas seleccionadas para acompañar nuestras carnes a la brasa y truchas de río.",
    image: "/images/b65272_img3f.jpg",
    action: "/cocina#vinos",
  },
  {
    title: "Cócteles & Macerados",
    desc: "Pisco Sour de muña, Chilcano QuinuaQ, chicha de jora y cervezas artesanales.",
    image: "/images/atardecer-corazon-quinuaq.png",
    action: "/cocina#cocteles",
  },
];

export function GloriaCartaCards() {
  return (
    <section className="gloria-section gloria-carta-section" id="carta" aria-labelledby="carta-collections-title">
      <div className="gloria-container">
        <span className="gloria-kicker">NUESTRA CARTA</span>
        <h2 id="carta-collections-title" className="gloria-heading-center">
          Colecciones de la <span className="gloria-accent">Cocina de QuinuaQ</span>
        </h2>
        <p className="gloria-sub-center">
          Los fuegos de nuestro horno a leña se encienden esperando tu llegada al valle.
        </p>

        <div className="gloria-carta-grid">
          {categories.map((cat, idx) => (
            <div key={idx} className="gloria-collection-card">
              <div className="gloria-card-media" style={{ position: "relative" }}>
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="gloria-card-img"
                />
              </div>
              <div className="gloria-card-body">
                <h3 className="gloria-card-title">{cat.title}</h3>
                <p className="gloria-card-desc">{cat.desc}</p>
                <Link href={cat.action} className="gloria-card-link">
                  Ver carta <Arrow />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="gloria-pdf-cta">
          <a href="/menu-quinuaq.pdf" target="_blank" rel="noopener noreferrer" className="gloria-btn-outline-dark">
            Descargar Carta Completa en PDF <Arrow diagonal />
          </a>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { Action, Photo, VisitInvitation } from "@/components/Editorial";
import { whatsapp } from "@/lib/site";
export const metadata: Metadata = { title: "Nuestra cocina", description: "Sabores de Ayacucho, productos de nuestra tierra y una mesa frente al valle. Descubre la cocina de QuinuaQ." };
const menu = [
  ["Chaufa de quinua", "Quinua, langostinos, filete de trucha y verduras orientales."],
  ["Puré de asado negro", "Carne en salsa dulce, papas nativas y ensalada."],
  ["Brochetas vietnamitas", "Pollo y cerdo, papas, encurtido de pepino y qapchi."],
  ["Lomo saltado", "Carne, papas nativas, tomate y cebolla."],
  ["Anticucho de corazón", "Con papas nativas, choclo, ensalada y qapchi."],
  ["Trucha al curry", "Leche de coco y arroz al ajonjolí."],
];
export default function Cocina() {
  return <main className="cuisine-page">
    <section className="editorial-heading wrap"><div><p className="eyebrow">Nuestra cocina</p><h1>La tierra,<br /><em>servida a la mesa.</em></h1></div><div><p>La quinua, la papa nativa, el cuy y la trucha son parte de nuestra manera de contar Ayacucho. Una cocina de raíces locales, abierta a nuevos encuentros.</p><Action href="/menu-quinuaq.pdf" external variant="text">Consultar la carta · PDF</Action></div></section>
    <figure className="cuisine-cover wrap"><Photo src="/images/b66433_img1f.jpg" alt="Platos y bebidas de QuinuaQ servidos con vistas a las montañas" priority sizes="90vw" position="center 60%" /><figcaption>Sabores de aquí. Una mesa para compartir.</figcaption></figure>
    <section className="menu-editorial wrap"><div><p className="eyebrow">De nuestra carta</p><h2>Recetas queridas.<br /><em>Encuentros nuevos.</em></h2><p>Una muestra de lo que sale de nuestra cocina. Consulta los precios y la disponibilidad de los platos al preparar tu visita.</p><Action href="/menu-quinuaq.pdf" external variant="outline">Ver la carta completa</Action></div><div className="menu-list">{menu.map(([name, detail], i) => <article key={name}><span className="item-number">0{i + 1}</span><div><h3>{name}</h3><p>{detail}</p></div></article>)}</div></section>
    <section className="table-story wrap"><Photo src="/images/b65268_img1f.jpg" alt="Una sopa de QuinuaQ con el paisaje andino de fondo" /><div><p className="eyebrow">A tu gusto, con cuidado</p><h2>La buena mesa<br />empieza por <em>escucharte.</em></h2><p>Si tienes alguna alergia o restricción alimentaria, cuéntanos antes de venir. Nuestro equipo te orientará sobre las opciones disponibles.</p><Action href={whatsapp} external variant="text">Hablar con el restaurante</Action></div></section>
    <VisitInvitation />
  </main>;
}

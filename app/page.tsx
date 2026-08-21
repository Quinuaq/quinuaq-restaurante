import Link from "next/link";
import { whatsapp } from "@/components/SiteHeader";

export default function Home() {
  return (
    <main>
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="eyebrow">Restaurante de campo · Quinua, Ayacucho</p>
          <h1>Ayacucho<br /><em>frente al valle.</em></h1>
          <p>Cuy, trucha, papa nativa y quinua. Sabores de nuestra tierra, cocinados con respeto y servidos sin prisa.</p>
          <div className="action-row"><a className="button solid" href={whatsapp} target="_blank" rel="noreferrer">Reservar <span>↗</span></a><Link className="text-action" href="/cocina">Conocer la carta <span>→</span></Link></div>
          <div className="hero-details" aria-label="Información esencial"><span>Cocina ayacuchana</span><span>Quinua · 3.300 m</span></div>
        </div>
        <div className="home-hero-image"><img src="/images/b65272_img3f.jpg" alt="Mesa servida frente al valle de Quinua" fetchPriority="high" /><span>Campo, cocina y hospitalidad</span></div>
      </section>

      <section className="home-intro wrap">
        <p className="section-index">01 · QUINUAQ</p>
        <h2>Comer bien.<br />Mirar lejos.<br /><em>Quedarse.</em></h2>
        <div><p>En el campo de Quinua, la cocina ayacuchana, el paisaje y la hospitalidad de nuestra gente se encuentran alrededor de una misma mesa.</p><Link className="arrow-link" href="/experiencia">Descubrir la experiencia <span>↗</span></Link></div>
      </section>

      <section className="home-feature">
        <div className="feature-image"><img src="/images/b66433_img1f.jpg" alt="Platos y cócteles de QuinuaQ" loading="lazy" decoding="async" /></div>
        <div className="feature-copy"><p className="eyebrow light">Nuestra cocina</p><h2>La memoria de casa,<br />servida de otro modo.</h2><p>Chicharrón ayacuchano, cuy, trucha, papa nativa, quinua y qapchi. Producto local, recetas queridas y una sensibilidad contemporánea.</p><Link className="button pale" href="/cocina">Explorar la carta <span>↗</span></Link></div>
      </section>

      <section className="home-links wrap">
        <Link href="/experiencia"><small>El lugar</small><strong>Un día en el campo</strong><span>↗</span><img src="/images/b91870_img1f.jpg" alt="Terraza de QuinuaQ" loading="lazy" decoding="async" /></Link>
        <Link href="/historia"><small>Nuestro propósito</small><strong>Cocinar abre caminos</strong><span>↗</span><img src="/images/b100259_img1f.jpg" alt="Formación de jóvenes cocineros" loading="lazy" decoding="async" /></Link>
      </section>

      <section className="reserve-band"><div><p className="eyebrow">Estamos a 10 minutos de la plaza</p><h2>Tu mesa en Quinua<br />te está esperando.</h2></div><div><p>Lunes y miércoles a domingo<br />9:30 a. m. — 5:00 p. m.</p><Link className="button dark" href="/visitanos">Planea tu visita <span>↗</span></Link></div></section>
    </main>
  );
}

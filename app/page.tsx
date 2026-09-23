import Link from "next/link";
import { Action, Arrow, Photo, VisitInvitation } from "@/components/Editorial";
import { awardSource, lodgingUrl, whatsapp } from "@/lib/site";

export default function Home() {
  return <main>
    <section className="landscape-hero">
      <Photo src="/images/atardecer-corazon-quinuaq.png" alt="El sol se despide del valle de Quinua, junto al mirador de QuinuaQ" priority sizes="100vw" />
      <div className="hero-shade" />
      <div className="landscape-content wrap"><p className="eyebrow">Restaurante de campo · Quinua, Ayacucho</p><h1>Ayacucho se siente<br /><em>en la mesa.</em></h1><p>Cocina con raíces. Un paisaje que invita a parar.<br className="desktop-break" /> Y una forma de recibir que nace del corazón.</p><div className="actions"><Action href={whatsapp} external variant="light">Reservar una mesa</Action><Action href="/cocina" variant="text">Descubrir la cocina</Action></div></div>
      <div className="hero-bottom wrap"><span>Campo, cocina y comunidad</span><a href="#bienvenidos">Conoce QuinuaQ <span aria-hidden="true">↓</span></a></div>
    </section>
    <a className="recognition" href={awardSource} target="_blank" rel="noopener noreferrer"><span className="recognition-symbol" aria-hidden="true">✳</span><span><strong>Prácticas Sostenibles</strong><span>Perú, Mucho Gusto · Tacna 2026</span></span><span className="recognition-more">Un reconocimiento a nuestro propósito <Arrow diagonal /></span></a>
    <section className="welcome wrap" id="bienvenidos"><div><p className="eyebrow">Bienvenidos a QuinuaQ</p><h2>Hay lugares a los que se viene<br /><em>para volver a conectar.</em></h2></div><div className="welcome-copy"><p>Con el sabor de nuestra tierra. Con la gente que queremos. Con las cosas que, sin hacer ruido, hacen bien.</p><p>En el campo de Quinua, te esperamos con cocina ayacuchana, una mesa frente al valle y un proyecto que abre oportunidades para jóvenes de nuestra región.</p></div></section>
    <section className="chapters wrap" aria-label="Tres maneras de conocer QuinuaQ">
      <Link className="chapter" href="/cocina"><Photo src="/images/b65272_img3f.jpg" alt="Una mesa de QuinuaQ con platos, flores y bebidas frente al valle" position="50% 45%" /><div className="chapter-label"><span>01 / La cocina</span><Arrow /></div><h3>El sabor de nuestra tierra.</h3><p>Productos locales, recetas queridas y el placer de compartir.</p></Link>
      <Link className="chapter" href="/historia"><Photo src="/images/b65269_img1f.jpg" alt="Jóvenes del centro de formación preparando platos en la cocina" position="62% center" /><div className="chapter-label"><span>02 / El propósito</span><Arrow /></div><h3>Una mesa que abre caminos.</h3><p>Conoce la historia y las personas que dan sentido a cada servicio.</p></Link>
      <a className="chapter" href={lodgingUrl}><Photo src="/images/atardecer-corazon-quinuaq.png" alt="El paisaje de Quinua al atardecer" position="62% center" /><div className="chapter-label"><span>03 / Casitas QuinuaQ</span><Arrow diagonal /></div><h3>Quédate un poco más.</h3><p>Descubre nuestras opciones para pasar la noche en Quinua.</p></a>
    </section>
    <section className="purpose-note"><div className="wrap"><p className="eyebrow">La hospitalidad tiene un propósito</p><h2>Comer bien también<br />puede <em>hacer bien.</em></h2><p>Somos restaurante y centro de formación. Junto a Mama Alice, la cocina se convierte en un oficio, una oportunidad y un futuro posible.</p><Action href="/historia" variant="text">Esta es nuestra historia</Action></div></section>
    <VisitInvitation />
  </main>;
}

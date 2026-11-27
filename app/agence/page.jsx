import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import Breadcrumbs from "../components/Breadcrumbs";
import { testimonials } from "../data";
import { pageMeta, breadcrumbs, abs } from "../lib/seo";

export const metadata = pageMeta({
  title: "L'agence : équipe marocaine indépendante à Marrakech",
  description: "Atlas Voyages est une agence indépendante fondée en 2014 à Guéliz, Marrakech. Guides officiels, riads familiaux et assistance sur place 7 jours sur 7.",
  path: "/agence",
  image: "/img/riad.jpg",
});
const crumbs = [["Accueil", "/"], ["Agence", "/agence"]];

export default function AgencePage() {
  return (
    <>
      <Header />
      <Breadcrumbs items={crumbs} />
      <main id="contenu">
        <section className="wrap page-head">
          <h1>Une équipe d'ici pour des voyageurs d'ailleurs</h1>
          <p className="lead">Atlas Voyages est une agence marocaine indépendante, fondée en 2014 dans un petit bureau de Guéliz, à Marrakech.</p>
        </section>
        <section className="section wrap about">
          <div className="about-photo">
            <Image src="/img/riad.jpg" alt="Patio d'un riad traditionnel à Marrakech" fill priority sizes="(max-width: 800px) 100vw, 45vw" />
          </div>
          <div className="about-text">
            <h2>Comment nous travaillons</h2>
            <p>Nous travaillons sans intermédiaire avec des riads familiaux, des coopératives et des campements berbères. Le chef d'agence répond encore à chaque message.</p>
            <ul className="plain">
              <li>Guides officiels, francophones et anglophones</li>
              <li>Assistance sur place, 7&nbsp;jours sur 7</li>
              <li>Annulation flexible</li>
            </ul>
            <p className="link-row"><Link href="/circuits">Voir les circuits</Link><Link href="/contact">Nous contacter</Link></p>
          </div>
        </section>
        <section className="section wrap quotes">
          <h2 className="sr-only">Avis de voyageurs</h2>
          <figure className="quote-lead">
            <blockquote>«&nbsp;{testimonials[0].text}&nbsp;»</blockquote>
            <figcaption>{testimonials[0].name}, {testimonials[0].from}. {testimonials[0].trip}.</figcaption>
          </figure>
          <div className="quote-side">
            {testimonials.slice(1).map((t) => (
              <figure key={t.name}>
                <blockquote>«&nbsp;{t.text}&nbsp;»</blockquote>
                <figcaption>{t.name}, {t.from}. {t.trip}.</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd data={{ "@graph": [breadcrumbs(crumbs), { "@type": "AboutPage", name: "L'agence Atlas Voyages", url: abs("/agence"), inLanguage: "fr", about: { "@id": abs("/#agence") } }] }} />
    </>
  );
}

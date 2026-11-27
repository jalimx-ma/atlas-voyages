import Image from "next/image";
import Link from "next/link";
import Header from "./components/Header";
import HeroScene from "./components/HeroScene";
import Magnetic from "./components/Magnetic";
import Tilt from "./components/Tilt";
import RouteLine from "./components/RouteLine";
import Footer from "./components/Footer";
import { pageMeta } from "./lib/seo";
import { destinations, packages, testimonials, steps } from "./data";

export const metadata = pageMeta({
  title: "Atlas Voyages, agence de voyage à Marrakech",
  description: "Circuits sur mesure au départ de Marrakech : médinas, Haut Atlas, désert de Merzouga. Site de démonstration.",
  path: "/",
});

export default function Home() {
  const [lead, ...others] = testimonials;
  return (
    <>
      <Header />
      <main id="contenu">
        <section className="hero">
          <Image src="/img/hero.jpg" alt="Marrakech au coucher du soleil, vue sur les toits de la médina" fill priority sizes="100vw" className="hero-img" />
          <div className="hero-shade" aria-hidden="true" />
          <HeroScene />
          <div className="wrap hero-copy">
            <h1>Du souk au Sahara, sans détour.</h1>
            <p>
              Circuits sur mesure au départ de Marrakech, avec des guides nés dans les
              régions qu'ils vous montrent.
            </p>
            <div className="hero-actions">
              <Magnetic><Link href="/circuits" className="btn btn-saffron">Voir les circuits</Link></Magnetic>
              <Magnetic><Link href="/contact" className="btn btn-line">Demander un devis</Link></Magnetic>
            </div>
          </div>
        </section>

        <section className="section wrap" id="destinations">
          <div className="section-head">
            <h2><Link href="/destinations">Six endroits que nous connaissons par cœur</Link></h2>
            <p>Du bleu de Chefchaouen aux dunes de Merzouga, chaque étape est testée par notre équipe.</p>
          </div>
          <div className="dest-grid">
            {destinations.map((d, i) => (
              <article className={`dest dest-${i + 1}`} key={d.slug}>
                <Link href={`/destinations/${d.slug}`} className="dest-link">
                  <Tilt className="dest-photo">
                    <Image src={d.image} alt={`${d.name} : ${d.region}`} fill sizes="(max-width: 800px) 100vw, 58vw" />
                  </Tilt>
                  <div className="dest-text">
                    <h3>{d.name}</h3>
                    <p>{d.region}. {d.duration}, dès {d.price}.</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="section wrap" id="circuits">
          <div className="section-head">
            <h2>Trois circuits, tous modifiables</h2>
            <p>Dates, rythme, hébergement : on ajuste le programme à votre voyage.</p>
          </div>
          <ul className="circuits">
            {packages.map((p) => (
              <li className={`circuit${p.featured ? " is-top" : ""}`} key={p.name}>
                <div className="circuit-main">
                  <h3><Link href={`/circuits/${p.slug}`}>{p.name}</Link></h3>
                  <p className="circuit-days">{p.days}{p.featured && <span className="tag">Le plus demandé</span>}</p>
                </div>
                <ul className="circuit-inc">
                  {p.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <div className="circuit-buy">
                  <p className="price"><strong>{p.price}</strong> <span>{p.unit}</span></p>
                  <Link href={`/circuits/${p.slug}`} className="btn btn-blue" aria-label={`Voir le circuit : ${p.name}`}>Voir le circuit</Link>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="section wrap route" aria-labelledby="route-h">
          <div className="route-copy">
            <h2 id="route-h">De Marrakech à Merzouga en quatre étapes</h2>
            <p>Notre circuit le plus demandé suit cette route : environ 560&nbsp;km répartis sur trois jours, avec des arrêts choisis plutôt que subis.</p>
            <ol className="route-steps">
              <li><strong>Marrakech</strong> Départ matinal par le col du Tizi n'Tichka.</li>
              <li><strong>Aït Ben Haddou</strong> Ksar classé à l'UNESCO, déjeuner chez l'habitant.</li>
              <li><strong>Gorges du Dadès</strong> Nuit en kasbah au bord de la vallée.</li>
              <li><strong>Merzouga</strong> Dromadaire au coucher du soleil, nuit au campement.</li>
            </ol>
          </div>
          <RouteLine />
        </section>

        <section className="process">
          <div className="wrap process-inner">
            <h2>Comment se passe la réservation</h2>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className="step-n" aria-hidden="true">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section wrap about" id="agence">
          <div className="about-photo">
            <Image src="/img/riad.jpg" alt="Patio d'un riad traditionnel à Marrakech" fill sizes="(max-width: 800px) 100vw, 45vw" />
          </div>
          <div className="about-text">
            <h2>Une équipe d'ici pour des voyageurs d'ailleurs</h2>
            <p>
              Atlas Voyages est née en 2014 dans un petit bureau de Guéliz. Agence marocaine
              et indépendante, nous travaillons sans intermédiaire avec des riads familiaux,
              des coopératives et des campements berbères.
            </p>
            <p>Le chef d'agence répond encore à chaque message.</p>
            <p><Link href="/agence" className="btn btn-blue">Découvrir l'agence</Link></p>
            <ul className="plain">
              <li>Guides officiels, francophones et anglophones</li>
              <li>Assistance sur place, 7&nbsp;jours sur 7</li>
              <li>Annulation flexible</li>
            </ul>
          </div>
        </section>

        <section className="section wrap quotes" id="avis">
          <h2 className="sr-only">Avis de voyageurs</h2>
          <figure className="quote-lead">
            <blockquote>«&nbsp;{lead.text}&nbsp;»</blockquote>
            <figcaption>{lead.name}, {lead.from}. {lead.trip}.</figcaption>
          </figure>
          <div className="quote-side">
            {others.map((t) => (
              <figure key={t.name}>
                <blockquote>«&nbsp;{t.text}&nbsp;»</blockquote>
                <figcaption>{t.name}, {t.from}. {t.trip}.</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="cta-band">
          <div className="wrap">
            <div>
              <h2>Parlez-nous de votre voyage</h2>
              <p>Réponse sous 24 heures ouvrées, en français, en anglais ou en arabe.</p>
            </div>
            <Link href="/contact" className="btn btn-saffron">Demander un devis</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

import Header from "./components/Header";
import Footer from "./components/Footer";
import { site, stats, destinations, packages, testimonials, steps } from "./data";

export default function Home() {
  return (
    <>
      <Header />

      {/* ---------- Hero ---------- */}
      <section className="hero">
        <img className="hero-bg" src="/img/hero.jpg" alt="Panorama de Marrakech au coucher du soleil" />
        <div className="container hero-content">
          <div className="hero-badge">★ 4,9/5 — plus de 480 avis voyageurs</div>
          <h1>
            Le Maroc, <em>autrement</em>.
          </h1>
          <p>
            Des circuits sur mesure au départ de Marrakech : médinas impériales,
            nuits dans le désert, sommets de l'Atlas et villages que les guides
            n'écrivent pas. Vous rêvez, nous organisons.
          </p>
          <div className="hero-actions">
            <a href="#circuits" className="btn btn-primary">
              Découvrir nos circuits
            </a>
            <a href="#contact" className="btn btn-ghost">
              Demander un devis gratuit
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Stats ---------- */}
      <section className="stats">
        <div className="container stats-grid">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Destinations ---------- */}
      <section className="section" id="destinations">
        <div className="container">
          <span className="eyebrow">Nos destinations</span>
          <h2 className="section-title">Six lieux, mille émotions</h2>
          <p className="section-intro">
            Du bleu de Chefchaouen aux dunes de Merzouga, chaque destination est
            testée et approuvée par notre équipe, saison après saison.
          </p>
          <div className="dest-grid">
            {destinations.map((d) => (
              <article className="dest-card" key={d.slug}>
                <img src={d.image} alt={d.name} loading="lazy" />
                <div className="dest-body">
                  <div className="dest-region">{d.region}</div>
                  <h3 className="dest-name">{d.name}</h3>
                  <p className="dest-desc">{d.description}</p>
                  <div className="dest-meta">
                    <span>
                      {d.duration} · dès <strong>{d.price}</strong>
                    </span>
                    <a className="link-more" href="/destinations">
                      Voir →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Steps ---------- */}
      <section className="section steps">
        <div className="container">
          <span className="eyebrow">Comment ça marche</span>
          <h2 className="section-title">Trois étapes, zéro stress</h2>
          <p className="section-intro">
            Pas de formulaires interminables ni de mauvaises surprises : une
            organisation simple, humaine et transparente.
          </p>
          <div className="steps-grid">
            {steps.map((s, i) => (
              <div className="step" key={s.title}>
                <div className="step-number">0{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Packages ---------- */}
      <section className="section" id="circuits">
        <div className="container">
          <span className="eyebrow">Circuits &amp; tarifs</span>
          <h2 className="section-title">Nos circuits signatures</h2>
          <p className="section-intro">
            Trois itinéraires rodés à la perfection, entièrement personnalisables
            selon vos dates, votre rythme et votre budget.
          </p>
          <div className="pack-grid">
            {packages.map((p) => (
              <div className={`pack${p.featured ? " featured" : ""}`} key={p.name}>
                {p.featured && <div className="pack-flag">Le plus demandé</div>}
                <div className="pack-days">{p.days}</div>
                <h3>{p.name}</h3>
                <div className="pack-price">{p.price}</div>
                <div className="pack-unit">{p.unit}</div>
                <ul>
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <a href="#contact" className="btn btn-primary">
                  Réserver ce circuit
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- About ---------- */}
      <section className="section" id="agence">
        <div className="container about-grid">
          <img src="/img/riad.jpg" alt="Patio d'un riad traditionnel à Marrakech" loading="lazy" />
          <div className="about-text">
            <span className="eyebrow">L'agence</span>
            <h2 className="section-title">Une équipe d'ici, au service de voyageurs d'ailleurs</h2>
            <p>
              Née en 2014 dans un petit bureau de Guéliz, Atlas Voyages est une
              agence 100 % marocaine et indépendante. Nos guides sont natifs des
              régions qu'ils vous font découvrir, nos chauffeurs connaissent
              chaque piste, et notre chef d'agence répond encore à chaque message.
            </p>
            <p>
              Nous travaillons sans intermédiaire avec des riads familiaux, des
              coopératives artisanales et des campements berbères : votre voyage
              fait vivre les gens d'ici.
            </p>
            <ul className="about-list">
              <li>Guides officiels francophones et anglophones</li>
              <li>Assistance sur place 7 jours sur 7</li>
              <li>Paiement sécurisé, annulation flexible</li>
              <li>Partenariats directs et équitables</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="section testis" id="avis">
        <div className="container">
          <span className="eyebrow">Ils ont voyagé avec nous</span>
          <h2 className="section-title">La parole aux voyageurs</h2>
          <p className="section-intro">
            4,9/5 de moyenne sur plus de 480 avis vérifiés. Voici ce que racontent
            celles et ceux qui sont partis avec nous.
          </p>
          <div className="testi-grid">
            {testimonials.map((t) => (
              <div className="testi" key={t.name}>
                <div className="testi-stars">★★★★★</div>
                <p className="testi-text">« {t.text} »</p>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-from">{t.from}</div>
                  <span className="testi-trip">{t.trip}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section className="section" id="contact">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">Contact</span>
            <h2 className="section-title">Parlez-nous de votre projet de voyage</h2>
            <p className="section-intro" style={{ marginBottom: "2rem" }}>
              Réponse garantie sous 24 heures ouvrées, en français, anglais ou arabe.
            </p>
            <div className="contact-info-item">
              <h3>Adresse</h3>
              <p>{site.address}</p>
            </div>
            <div className="contact-info-item">
              <h3>Téléphone</h3>
              <p>{site.phone}</p>
            </div>
            <div className="contact-info-item">
              <h3>E-mail</h3>
              <p>{site.email}</p>
            </div>
            <div className="contact-info-item">
              <h3>Horaires</h3>
              <p>{site.hours}</p>
            </div>
          </div>
          <form className="contact-form" action="#" method="post">
            <div className="form-row">
              <div className="field">
                <label htmlFor="nom">Nom complet</label>
                <input id="nom" name="nom" type="text" placeholder="Votre nom" />
              </div>
              <div className="field">
                <label htmlFor="email">E-mail</label>
                <input id="email" name="email" type="email" placeholder="vous@exemple.com" />
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="circuit">Circuit souhaité</label>
                <select id="circuit" name="circuit" defaultValue="">
                  <option value="" disabled>
                    Choisir un circuit
                  </option>
                  {packages.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                  <option value="sur-mesure">Voyage sur mesure</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="date">Date de départ</label>
                <input id="date" name="date" type="date" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="message">Votre message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Nombre de voyageurs, budget approximatif, envies particulières…"
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Envoyer ma demande
            </button>
            <p className="form-note">
              Formulaire de démonstration — aucune donnée n'est réellement envoyée.
            </p>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}

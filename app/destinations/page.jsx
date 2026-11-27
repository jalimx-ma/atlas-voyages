import Header from "../components/Header";
import Footer from "../components/Footer";
import { destinations } from "../data";

export const metadata = {
  title: "Destinations — Atlas Voyages",
  description:
    "Toutes nos destinations au Maroc : Marrakech, Merzouga, Chefchaouen, Essaouira, Fès et le Haut Atlas.",
};

export default function DestinationsPage() {
  return (
    <>
      <Header />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow" style={{ color: "var(--gold)" }}>
            Le Maroc en profondeur
          </span>
          <h1>Nos destinations</h1>
          <p>
            Chaque itinéraire est construit à la main par notre équipe de
            Marrakech. Voici les lieux que nous connaissons mieux que personne.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container detail-list">
          {destinations.map((d) => (
            <article className="detail-item" key={d.slug}>
              <img src={d.image} alt={d.name} loading="lazy" />
              <div>
                <span className="eyebrow">{d.region}</span>
                <h2 className="section-title" style={{ marginBottom: "0.6rem" }}>
                  {d.name}
                </h2>
                <p style={{ color: "var(--ink-soft)" }}>{d.description}</p>
                <div className="detail-tags">
                  {d.highlights.map((h) => (
                    <span className="detail-tag" key={h}>
                      {h}
                    </span>
                  ))}
                </div>
                <p style={{ marginBottom: "1.4rem" }}>
                  {d.duration} · dès <strong style={{ color: "var(--ocean)" }}>{d.price}</strong> par personne
                </p>
                <a href="/#contact" className="btn btn-primary">
                  Demander ce voyage
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

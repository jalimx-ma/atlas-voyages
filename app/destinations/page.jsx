import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { destinations } from "../data";

export const metadata = {
  title: "Destinations | Atlas Voyages",
  description: "Marrakech, Merzouga, Chefchaouen, Essaouira, Fès et le Haut Atlas : nos destinations au Maroc.",
};

export default function DestinationsPage() {
  return (
    <>
      <Header />
      <main id="contenu">
        <section className="wrap page-head">
          <h1>Nos destinations</h1>
          <p>Chaque itinéraire est construit à la main depuis Marrakech.</p>
        </section>
        <div className="wrap detail-list">
          {destinations.map((d, i) => (
            <article className={`detail${i % 2 ? " flip" : ""}`} id={d.slug} key={d.slug}>
              <div className="detail-photo">
                <Image src={d.image} alt={`${d.name}, ${d.region.toLowerCase()}`} fill sizes="(max-width: 800px) 100vw, 50vw" />
              </div>
              <div className="detail-text">
                <h2>{d.name}</h2>
                <p className="detail-region">{d.region}</p>
                <p>{d.description}</p>
                <ul className="plain">
                  {d.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <p className="detail-price">{d.duration}, dès <strong>{d.price}</strong> par personne</p>
                <Link href="/#contact" className="btn btn-blue">Demander ce voyage</Link>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

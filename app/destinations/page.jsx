import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import Breadcrumbs from "../components/Breadcrumbs";
import { destinations } from "../data";
import { pageMeta, breadcrumbs, abs } from "../lib/seo";

export const metadata = pageMeta({
  title: "Destinations au Maroc",
  description: "Marrakech, Merzouga, Chefchaouen, Essaouira, Fès et le Haut Atlas : six destinations au Maroc, avec durée conseillée, prix et trajet depuis Marrakech.",
  path: "/destinations",
});

const crumbs = [["Accueil", "/"], ["Destinations", "/destinations"]];

export default function DestinationsPage() {
  return (
    <>
      <Header />
      <Breadcrumbs items={crumbs} />
      <main id="contenu">
        <section className="wrap page-head">
          <h1>Nos destinations</h1>
          <p>Six destinations au Maroc, toutes construites à la main depuis Marrakech.</p>
        </section>
        <div className="wrap detail-list">
          {destinations.map((d, i) => (
            <article className={`detail${i % 2 ? " flip" : ""}`} key={d.slug}>
              <div className="detail-photo">
                <Image src={d.image} alt={`${d.name} : ${d.region}`} fill sizes="(max-width: 800px) 100vw, 50vw" />
              </div>
              <div className="detail-text">
                <h2><Link href={`/destinations/${d.slug}`}>{d.name}</Link></h2>
                <p className="detail-region">{d.region}</p>
                <p>{d.description}</p>
                <p className="detail-price">{d.duration}, dès <strong>{d.price}</strong> par personne</p>
                <Link href={`/destinations/${d.slug}`} className="btn btn-blue" aria-label={`Découvrir ${d.name}`}>Découvrir {d.name}</Link>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
      <JsonLd data={{ "@graph": [breadcrumbs(crumbs), { "@type": "CollectionPage", name: "Destinations au Maroc", url: abs("/destinations"), inLanguage: "fr", mainEntity: { "@type": "ItemList", itemListElement: destinations.map((d, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/destinations/${d.slug}`), name: d.name })) } }] }} />
    </>
  );
}

import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import Breadcrumbs from "../components/Breadcrumbs";
import { packages } from "../data";
import { pageMeta, breadcrumbs, abs } from "../lib/seo";

export const metadata = pageMeta({
  title: "Circuits au Maroc au départ de Marrakech",
  description: "Trois circuits modifiables : Échappée Impériale (4 jours), Nuit sous les étoiles (3 jours) et Grand Tour du Maroc (10 jours). Prix en dirhams.",
  path: "/circuits",
});
const crumbs = [["Accueil", "/"], ["Circuits", "/circuits"]];

export default function CircuitsPage() {
  return (
    <>
      <Header />
      <Breadcrumbs items={crumbs} />
      <main id="contenu">
        <section className="wrap page-head">
          <h1>Nos circuits</h1>
          <p>Trois circuits, tous modifiables : dates, rythme et hébergement s'ajustent à votre voyage.</p>
        </section>
        <section className="wrap section">
          <ul className="circuits">
            {packages.map((p) => (
              <li className={`circuit${p.featured ? " is-top" : ""}`} key={p.slug}>
                <div className="circuit-main">
                  <h2><Link href={`/circuits/${p.slug}`}>{p.name}</Link></h2>
                  <p className="circuit-days">{p.days}{p.featured && <span className="tag">Le plus demandé</span>}</p>
                </div>
                <ul className="circuit-inc">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <div className="circuit-buy">
                  <p className="price"><strong>{p.price}</strong> <span>{p.unit}</span></p>
                  <Link href={`/circuits/${p.slug}`} className="btn btn-blue" aria-label={`Voir le circuit : ${p.name}`}>Voir le circuit</Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
      <JsonLd data={{ "@graph": [breadcrumbs(crumbs), { "@type": "CollectionPage", name: "Circuits au Maroc", url: abs("/circuits"), inLanguage: "fr", mainEntity: { "@type": "ItemList", itemListElement: packages.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/circuits/${p.slug}`), name: p.name })) } }] }} />
    </>
  );
}

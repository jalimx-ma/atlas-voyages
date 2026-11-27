import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import JsonLd from "../../components/JsonLd";
import Breadcrumbs from "../../components/Breadcrumbs";
import { destinations, packages, circuitInfo } from "../../data";
import { pageMeta, breadcrumbs, abs } from "../../lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => packages.map((p) => ({ slug: p.slug }));
const find = (slug) => packages.find((p) => p.slug === slug);

export async function generateMetadata({ params }) {
  const p = find((await params).slug);
  if (!p) return {};
  const first = destinations.find((d) => d.slug === circuitInfo[p.slug].destinations[0]);
  return pageMeta({
    title: `${p.name} : circuit ${p.days.split(" /")[0]} au Maroc`,
    description: circuitInfo[p.slug].answer,
    path: `/circuits/${p.slug}`,
    image: first.image,
  });
}

export default async function CircuitPage({ params }) {
  const p = find((await params).slug);
  if (!p) notFound();
  const info = circuitInfo[p.slug];
  const stops = info.destinations.map((s) => destinations.find((d) => d.slug === s));
  const crumbs = [["Accueil", "/"], ["Circuits", "/circuits"], [p.name, `/circuits/${p.slug}`]];
  const priceNum = p.price.replace(/\s/g, "");
  return (
    <>
      <Header />
      <Breadcrumbs items={crumbs} />
      <main id="contenu">
        <section className="wrap page-head">
          <h1>{p.name}</h1>
          <p className="lead">{info.answer}</p>
          <div className="hero-page">
            <Image src={stops[0].image} alt={`${stops[0].name} : ${stops[0].region}`} fill priority sizes="(max-width: 1200px) 100vw, 1180px" />
          </div>
          <dl className="facts">
            <div><dt>Durée</dt><dd>{p.days}</dd></div>
            <div><dt>Prix</dt><dd>{p.price}&nbsp;{p.unit}</dd></div>
            <div><dt>Départ</dt><dd>Marrakech, dates à la carte</dd></div>
            <div><dt>Étapes</dt><dd>{stops.map((s) => s.name).join(", ")}</dd></div>
          </dl>
          <p style={{ marginTop: "1.5rem" }}><Link href="/contact" className="btn btn-saffron">Demander un devis pour ce circuit</Link></p>
        </section>
        <div className="wrap">
          <section className="prose-block">
            <h2>Programme jour par jour</h2>
            <ol className="days">
              {info.itinerary.map(([title, text]) => (
                <li key={title + text}><div><h3>{title}</h3><p>{text}</p></div></li>
              ))}
            </ol>
          </section>
          <section className="prose-block">
            <h2>Ce qui est inclus</h2>
            <div className="two-lists">
              <div><h3>Inclus</h3><ul className="plain">{info.included.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div><h3>Non inclus</h3><ul className="plain">{info.excluded.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </div>
          </section>
          <section className="prose-block">
            <h2>Les étapes</h2>
            <div className="link-row">
              {stops.map((s) => <Link key={s.slug} href={`/destinations/${s.slug}`}>{s.name}</Link>)}
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <JsonLd data={{ "@graph": [breadcrumbs(crumbs), { "@type": "TouristTrip", name: p.name, description: info.answer, url: abs(`/circuits/${p.slug}`), image: abs(stops[0].image), touristType: "Voyageurs individuels et en famille", provider: { "@id": abs("/#agence") }, itinerary: { "@type": "ItemList", itemListElement: stops.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: abs(`/destinations/${s.slug}`) })) }, offers: { "@type": "Offer", price: priceNum, priceCurrency: "MAD", availability: "https://schema.org/InStock", url: abs(`/circuits/${p.slug}`) } }] }} />
    </>
  );
}

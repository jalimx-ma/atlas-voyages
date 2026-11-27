import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import JsonLd from "../../components/JsonLd";
import Breadcrumbs from "../../components/Breadcrumbs";
import { destinations, packages, destinationInfo } from "../../data";
import { pageMeta, breadcrumbs, abs } from "../../lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => destinations.map((d) => ({ slug: d.slug }));

const find = (slug) => destinations.find((d) => d.slug === slug);

export async function generateMetadata({ params }) {
  const d = find((await params).slug);
  if (!d) return {};
  return pageMeta({
    title: `${d.name} : ${d.region.toLowerCase()}, circuits et conseils`,
    description: `${destinationInfo[d.slug].answer.slice(0, 150).replace(/\s+\S*$/, "")}…`,
    path: `/destinations/${d.slug}`,
    image: d.image,
  });
}

export default async function DestinationPage({ params }) {
  const d = find((await params).slug);
  if (!d) notFound();
  const info = destinationInfo[d.slug];
  const circuits = packages.filter((p) => info.circuits.includes(p.slug));
  const others = destinations.filter((x) => x.slug !== d.slug).slice(0, 3);
  const crumbs = [["Accueil", "/"], ["Destinations", "/destinations"], [d.name, `/destinations/${d.slug}`]];
  return (
    <>
      <Header />
      <Breadcrumbs items={crumbs} />
      <main id="contenu">
        <section className="wrap page-head">
          <h1>{d.name}</h1>
          <p className="lead">{info.answer}</p>
          <div className="hero-page">
            <Image src={d.image} alt={`${d.name} : ${d.region}`} fill priority sizes="(max-width: 1200px) 100vw, 1180px" />
          </div>
          <dl className="facts">
            <div><dt>Durée conseillée</dt><dd>{d.duration}</dd></div>
            <div><dt>À partir de</dt><dd>{d.price} par personne</dd></div>
            <div><dt>Depuis Marrakech</dt><dd>{info.from}</dd></div>
            <div><dt>Meilleure période</dt><dd>{info.season}</dd></div>
          </dl>
        </section>
        <div className="wrap">
          <section className="prose-block">
            <h2>Pourquoi aller à {d.name}</h2>
            <div>
              <p>{d.description}</p>
              <h3 className="sr-only">À voir et à faire</h3>
              <ul className="plain">{d.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            </div>
          </section>
          <section className="prose-block">
            <h2>Circuits qui passent par {d.name}</h2>
            <div>
              <ul className="plain">
                {circuits.map((c) => (
                  <li key={c.slug}><Link href={`/circuits/${c.slug}`}><strong>{c.name}</strong></Link>, {c.days}, {c.price}&nbsp;MAD par personne</li>
                ))}
              </ul>
              <p className="link-row"><Link href="/contact">Demander un voyage sur mesure</Link></p>
            </div>
          </section>
          <section className="prose-block">
            <h2>Autres destinations</h2>
            <div className="link-row">
              {others.map((o) => <Link key={o.slug} href={`/destinations/${o.slug}`}>{o.name}</Link>)}
              <Link href="/destinations">Toutes les destinations</Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <JsonLd data={{ "@graph": [breadcrumbs(crumbs), { "@type": "TouristDestination", name: d.name, description: info.answer, url: abs(`/destinations/${d.slug}`), image: abs(d.image), touristType: "Voyageurs individuels et en famille", availableLanguage: "fr" }] }} />
    </>
  );
}

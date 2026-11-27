import Header from "../components/Header";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import Breadcrumbs from "../components/Breadcrumbs";
import { faq } from "../data";
import { pageMeta, breadcrumbs, abs } from "../lib/seo";

export const metadata = pageMeta({
  title: "Questions fréquentes sur nos voyages au Maroc",
  description: "Meilleure période, modification des circuits, guides, réservation, annulation et visa : réponses courtes aux questions des voyageurs.",
  path: "/faq",
});
const crumbs = [["Accueil", "/"], ["FAQ", "/faq"]];

export default function FaqPage() {
  return (
    <>
      <Header />
      <Breadcrumbs items={crumbs} />
      <main id="contenu">
        <section className="wrap page-head">
          <h1>Questions fréquentes</h1>
          <p>Les réponses aux questions que nos voyageurs posent le plus avant de réserver.</p>
        </section>
        <section className="wrap section faq-list">
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary><h2 style={{ fontSize: "inherit", letterSpacing: "inherit" }}>{q}</h2></summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      </main>
      <Footer />
      <JsonLd data={{ "@graph": [breadcrumbs(crumbs), { "@type": "FAQPage", url: abs("/faq"), inLanguage: "fr", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] }} />
    </>
  );
}

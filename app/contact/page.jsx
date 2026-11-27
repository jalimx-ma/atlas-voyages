import Header from "../components/Header";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import Breadcrumbs from "../components/Breadcrumbs";
import ContactForm from "../components/ContactForm";
import { site, packages } from "../data";
import { pageMeta, breadcrumbs, abs } from "../lib/seo";

export const metadata = pageMeta({
  title: "Contact et demande de devis",
  description: "Parlez-nous de votre voyage : téléphone, e-mail, adresse à Guéliz (Marrakech) et formulaire de devis. Réponse sous 24 heures ouvrées.",
  path: "/contact",
});
const crumbs = [["Accueil", "/"], ["Contact", "/contact"]];

export default function ContactPage() {
  return (
    <>
      <Header />
      <Breadcrumbs items={crumbs} />
      <main id="contenu">
        <section className="wrap page-head">
          <h1>Parlez-nous de votre voyage</h1>
          <p>Nous répondons sous 24 heures ouvrées, en français, en anglais ou en arabe.</p>
        </section>
        <section className="contact" style={{ marginTop: "2rem" }}>
          <div className="wrap contact-inner">
            <div className="contact-info">
              <dl>
                <dt>Adresse</dt><dd>{site.address}</dd>
                <dt>Téléphone</dt><dd><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></dd>
                <dt>E-mail</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
                <dt>Horaires</dt><dd>{site.hours}</dd>
              </dl>
            </div>
            <ContactForm circuits={packages.map((p) => p.name)} />
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd data={{ "@graph": [breadcrumbs(crumbs), { "@type": "ContactPage", name: "Contact Atlas Voyages", url: abs("/contact"), inLanguage: "fr", about: { "@id": abs("/#agence") } }] }} />
    </>
  );
}

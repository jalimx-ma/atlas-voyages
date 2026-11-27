import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata = { title: "Page introuvable", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="contenu" className="wrap page-head" style={{ paddingBottom: "6rem" }}>
        <h1>Page introuvable</h1>
        <p>Cette page n'existe pas ou a changé d'adresse.</p>
        <p className="link-row"><Link href="/">Accueil</Link><Link href="/destinations">Destinations</Link><Link href="/circuits">Circuits</Link></p>
      </main>
      <Footer />
    </>
  );
}

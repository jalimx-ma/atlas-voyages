import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Link href="/" className="logo" aria-label="Atlas Voyages, accueil">
          Atlas Voyages
        </Link>
        <nav className="nav" aria-label="Navigation principale">
          <Link href="/destinations">Destinations</Link>
          <Link href="/circuits">Circuits</Link>
          <Link href="/agence">Agence</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/contact" className="nav-cta">Demander un devis</Link>
        </nav>
      </div>
    </header>
  );
}

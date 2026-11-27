"use client";

import { useEffect, useState } from "react";
import { site } from "../data";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header${scrolled ? " scrolled" : ""}`}>
      <div className="container header-inner">
        <a href="/" className="logo">
          Atlas<span>Voyages</span>
        </a>
        <nav className="nav">
          <a href="/#destinations">Destinations</a>
          <a href="/#circuits">Circuits</a>
          <a href="/#agence">L'agence</a>
          <a href="/#avis">Avis</a>
          <a href="/#contact" className="btn-nav">
            Devis gratuit
          </a>
        </nav>
      </div>
    </header>
  );
}

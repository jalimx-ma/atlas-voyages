"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { m } from "motion/react";
import ScrollProgress from "./ScrollProgress";

const links = [
  ["/destinations", "Destinations"],
  ["/circuits", "Circuits"],
  ["/agence", "Agence"],
  ["/faq", "FAQ"],
];

export default function Header() {
  const path = usePathname();
  const [hover, setHover] = useState(null);
  return (
    <header className="header">
      <ScrollProgress />
      <div className="wrap header-inner">
        <Link href="/" className="logo" aria-label="Atlas Voyages, accueil">
          Atlas Voyages
        </Link>
        <nav className="nav" aria-label="Navigation principale" onPointerLeave={() => setHover(null)}>
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="nav-link"
              aria-current={path.startsWith(href) ? "page" : undefined}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHover(href)}
              onFocus={() => setHover(href)}
              onBlur={() => setHover(null)}
            >
              {label}
              {hover === href && (
                <m.span
                  layoutId="nav-underline"
                  className="nav-underline"
                  transition={{ type: "spring", stiffness: 520, damping: 38 }}
                  aria-hidden="true"
                />
              )}
            </Link>
          ))}
          <Link href="/contact" className="nav-cta">Demander un devis</Link>
        </nav>
      </div>
    </header>
  );
}

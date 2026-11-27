import Link from "next/link";
import { site, destinations } from "../data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-logo">Atlas Voyages</p>
          <p className="footer-about">
            Agence de voyage indépendante à Marrakech. Site de démonstration, contenu fictif.
          </p>
        </div>
        <div>
          <h2>Destinations</h2>
          <ul>
            {destinations.map((d) => (
              <li key={d.slug}><Link href={`/destinations#${d.slug}`}>{d.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li>{site.address}</li>
            <li>{site.hours}</li>
          </ul>
        </div>
      </div>
      <p className="wrap footer-bottom">© 2026 Atlas Voyages. Démonstration, licence n°&nbsp;24-MA-0012 fictive.</p>
    </footer>
  );
}

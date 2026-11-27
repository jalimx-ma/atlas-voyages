import { site, destinations } from "../data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="logo">
              Atlas<span>Voyages</span>
            </p>
            <p style={{ marginTop: "1rem", fontSize: "0.92rem", maxWidth: "320px" }}>
              Agence de voyage indépendante à Marrakech. Des circuits sur mesure,
              des guides passionnés et le Maroc que l'on ne trouve pas dans les brochures.
            </p>
          </div>
          <div>
            <h4>DESTINATIONS</h4>
            {destinations.slice(0, 5).map((d) => (
              <a key={d.slug} href="/destinations">
                {d.name}
              </a>
            ))}
          </div>
          <div>
            <h4>CONTACT</h4>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href="#contact">{site.address}</a>
            <a href="#contact">{site.hours}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Atlas Voyages — Agence de voyage, Marrakech. Site de démonstration.</span>
          <span>Licence touristique n° 24-MA-0012 (fictive)</span>
        </div>
      </div>
    </footer>
  );
}

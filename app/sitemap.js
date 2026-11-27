import { destinations, packages } from "./data";
import { abs } from "./lib/seo";

// Dates fixes : à mettre à jour seulement quand le contenu change vraiment.
const LAST = new Date("2026-11-27");

export default function sitemap() {
  const pages = ["/", "/destinations", "/circuits", "/agence", "/faq", "/contact"];
  return [
    ...pages,
    ...destinations.map((d) => `/destinations/${d.slug}`),
    ...packages.map((p) => `/circuits/${p.slug}`),
  ].map((path) => ({ url: abs(path), lastModified: LAST }));
}

import { abs } from "./lib/seo";

// Les pages restent explorables : la balise noindex (voir layout.jsx) doit pouvoir être lue.
// Bots de recherche IA autorisés ; politique d'entraînement : voir README.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: abs("/sitemap.xml"),
  };
}

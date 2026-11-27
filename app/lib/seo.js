import { site } from "../data";

export const SITE_URL = (process.env.SITE_URL || "https://atlas-voyages-one.vercel.app").replace(/\/$/, "");
/** Démo : noindex par défaut. Mettre INDEXABLE=true dans Vercel pour autoriser l'indexation. */
export const INDEXABLE = process.env.INDEXABLE === "true";

export const abs = (path = "/") => `${SITE_URL}${path}`;

export function pageMeta({ title, description, path, image = "/img/hero.jpg" }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: "fr_MA", type: "website", images: [{ url: image, width: 1600, height: 1067 }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const organization = {
  "@type": "TravelAgency",
  "@id": abs("/#agence"),
  name: site.name,
  url: abs("/"),
  logo: abs("/icon.svg"),
  image: abs("/img/hero.jpg"),
  telephone: site.phone,
  email: site.email,
  foundingDate: site.founded,
  address: { "@type": "PostalAddress", streetAddress: "12, avenue Mohammed V, Guéliz", addressLocality: "Marrakech", addressCountry: "MA" },
  areaServed: "MA",
  knowsLanguage: ["fr", "en", "ar"],
};

export function breadcrumbs(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
  };
}

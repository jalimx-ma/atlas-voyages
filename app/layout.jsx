import { Bricolage_Grotesque, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import MotionProvider from "./components/MotionProvider";
import JsonLd from "./components/JsonLd";
import { SITE_URL, INDEXABLE, abs, organization } from "./lib/seo";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz", "wdth"],
});
const body = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Atlas Voyages, agence de voyage à Marrakech", template: "%s | Atlas Voyages" },
  description:
    "Circuits sur mesure au départ de Marrakech : médinas, Haut Atlas, désert de Merzouga. Site de démonstration.",
  alternates: { canonical: "/" },
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: true },
  openGraph: { siteName: "Atlas Voyages", locale: "fr_MA", type: "website", images: [{ url: "/img/hero.jpg", width: 1600, height: 1067 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#2336b5" };

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#contenu">Aller au contenu</a>
        <MotionProvider>{children}</MotionProvider>
        <JsonLd data={{ "@graph": [organization, { "@type": "WebSite", "@id": abs("/#site"), url: abs("/"), name: "Atlas Voyages", inLanguage: "fr", publisher: { "@id": abs("/#agence") } }] }} />
      </body>
    </html>
  );
}

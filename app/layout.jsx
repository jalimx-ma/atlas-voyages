import "./globals.css";

export const metadata = {
  title: "Atlas Voyages — Agence de voyage à Marrakech",
  description:
    "Atlas Voyages, votre agence de voyage à Marrakech. Circuits dans le désert, escapades impériales et séjours sur mesure au Maroc.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

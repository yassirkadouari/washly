import "./globals.css";

export const metadata = {
  title: "WASHLY — Pressing Nouvelle Génération | CleanTech & Éco-Responsable",
  description:
    "WASHLY révolutionne le pressing au Maroc. Lavage écologique, collecte et livraison à domicile, recyclage de l'eau jusqu'à 80%. Premier réseau zéro déchet à Casablanca.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "DATTS FOOD — Traiteur événementiel : buffets, barbecues, food truck",
  description: "Traiteur pour vos événements privés et professionnels : grands buffets, apéro dînatoire, barbecues Brasero, michouis, porcelets grillés et food truck burgers. Cuisine simple, généreuse, produits frais",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

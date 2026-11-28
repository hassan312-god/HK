"use client";

import { usePathname } from "next/navigation";

// l'accueil est une grille seule : ni menu, ni pied de page, ni chatbot
export default function HideOnHome({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? null : <>{children}</>;
}

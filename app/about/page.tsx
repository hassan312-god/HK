import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Code } from "lucide-react";
import { Hero, PageShell, ResumeItem, button, muted, title } from "@/components/page-shell";
import { PERSONAL_INFO } from "@/lib/constants";

export const metadata: Metadata = { title: "À propos | Hassan Bacri KEITA" };

const timeline = [
  {
    year: "En cours",
    title: "Formation IT",
    description: "Administration système, réseaux, infrastructure et sécurité",
  },
  {
    year: "Depuis 2025",
    title: "Projets publics sur GitHub",
    description: "Applications web, de bureau et outils autour de l'IA",
  },
];

const icons = [BookOpen, Code];

export default function AboutPage() {
  return (
    <PageShell>
      <Hero heading="À propos de moi" lead={PERSONAL_INFO.bio} image="/portrait.png" alt={PERSONAL_INFO.name}>
        <Link href="/contact" className={button}>Me contacter</Link>
      </Hero>
      <section className="grid items-start gap-12 py-16 lg:grid-cols-2">
        <div>
          <h2 className={`${title} text-4xl font-semibold`}>Mon parcours</h2>
          <p className={`${muted} mt-3`}>
            Je crois fermement que la technologie doit être au service de l&apos;utilisateur et de l&apos;entreprise.
            Mon approche combine une expertise technique solide en développement web avec une compréhension
            approfondie des systèmes, réseaux et infrastructure IT pour créer des solutions complètes et performantes.
          </p>
        </div>
        <div className="grid gap-6">
          {timeline.map((item, i) => (
            <ResumeItem key={item.year} icon={icons[i]}>
              <p className="text-xs font-bold uppercase">{item.year}</p>
              <h3 className={`${title} font-semibold`}>{item.title}</h3>
              <p>{item.description}</p>
            </ResumeItem>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { PERSONAL_INFO } from "@/lib/constants";

export const metadata: Metadata = { title: "À propos | Hassan Bacri KEITA" };

const timeline = [
  {
    year: "2023 - Présent",
    title: "Formation IT",
    description: "Formation intensive en administration système, réseaux et infrastructure IT",
  },
  {
    year: "2021 - 2023",
    title: "Développeur Web Senior",
    description: "Développement d'applications web complexes avec React/Next.js",
  },
  {
    year: "2019 - 2021",
    title: "Développeur Full Stack",
    description: "Création d'applications complètes frontend/backend",
  },
  {
    year: "2018 - 2019",
    title: "Début en Développement",
    description: "Premiers projets web et apprentissage des technologies modernes",
  },
];

export default function AboutPage() {
  return (
    <PageShell title="À propos" intro={`${PERSONAL_INFO.title} · ${PERSONAL_INFO.location}`}>
      <p className="max-w-3xl leading-relaxed">{PERSONAL_INFO.bio}</p>
      <p className="max-w-3xl leading-relaxed text-muted-foreground">
        Je crois fermement que la technologie doit être au service de l&apos;utilisateur et de l&apos;entreprise.
        Mon approche combine une expertise technique solide en développement web avec une compréhension
        approfondie des systèmes, réseaux et infrastructure IT pour créer des solutions complètes et performantes.
      </p>
      <section>
        <h2 className="mb-4 text-2xl font-bold">Mon parcours</h2>
        <ol className="space-y-6 border-l-2 border-primary pl-6">
          {timeline.map((item) => (
            <li key={item.year}>
              <p className="text-sm font-semibold text-primary">{item.year}</p>
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </PageShell>
  );
}

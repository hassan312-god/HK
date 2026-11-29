import type { Metadata } from "next";
import Image from "next/image";
import { PageShell, Section, muted, title } from "@/components/page-shell";
import { IT_PROJECTS, WEB_PROJECTS } from "@/lib/constants";

export const metadata: Metadata = { title: "Projets | Hassan Bacri KEITA" };

const groups = [
  { heading: "Mes projets web", projects: WEB_PROJECTS },
  { heading: "Bureau, IA & outils", projects: IT_PROJECTS },
];

export default function ProjectsPage() {
  return (
    <PageShell>
      {groups.map((group, g) => (
        <Section key={group.heading} heading={group.heading}>
          <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {group.projects.map((project, i) => (
              <article key={project.title} className="flex flex-col">
                <div className="relative mb-6 h-48 overflow-hidden rounded-xl bg-gray-100">
                  <Image src={`/template/projet-${((g * 3 + i) % 4) + 1}.svg`} alt="" fill className="object-cover" />
                </div>
                <h3 className={`${title} mb-2 text-xl font-semibold`}>{project.title}</h3>
                <p className={`${muted} mb-4`}>{project.description}</p>
                <p className="mb-2 text-xs font-bold uppercase text-gray-900">{project.technologies.join(" · ")}</p>
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-auto text-sm font-semibold text-gray-900 underline">Voir sur GitHub</a>
              </article>
            ))}
          </div>
        </Section>
      ))}
    </PageShell>
  );
}

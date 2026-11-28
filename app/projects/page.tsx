import type { Metadata } from "next";
import { Card, PageShell, Section, Tags } from "@/components/page-shell";
import { IT_PROJECTS, WEB_PROJECTS } from "@/lib/constants";

export const metadata: Metadata = { title: "Projets | Hassan Bacri KEITA" };

export default function ProjectsPage() {
  return (
    <PageShell title="Projets" intro="Réalisations en développement web et en infrastructure.">
      <Section title="Web">
        {WEB_PROJECTS.map((project) => (
          <Card key={project.id} title={project.title}>
            <p className="text-sm text-muted-foreground">{project.description}</p>
            <Tags items={project.technologies} />
            <p className="text-xs"><strong>Défi :</strong> {project.challenges}</p>
          </Card>
        ))}
      </Section>
      <Section title="IT & infrastructure">
        {IT_PROJECTS.map((project) => (
          <Card key={project.id} title={project.title}>
            <p className="text-xs font-semibold text-primary">
              {project.status === "Completed" ? "Terminé" : "En cours"}
            </p>
            <p className="text-sm text-muted-foreground">{project.description}</p>
            <Tags items={project.technologies} />
            <p className="text-xs"><strong>Méthode :</strong> {project.methodology}</p>
          </Card>
        ))}
      </Section>
    </PageShell>
  );
}

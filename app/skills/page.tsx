import type { Metadata } from "next";
import { Cloud, Code, Database, LayoutGrid, Network, Palette, Terminal, Cpu } from "lucide-react";
import { PageShell, Section, SkillCard, muted } from "@/components/page-shell";
import { IT_SKILLS, WEB_SKILLS } from "@/lib/constants";

export const metadata: Metadata = { title: "Compétences | Hassan Bacri KEITA" };

const groups = [
  { eyebrow: "Développement web", heading: "Ce que je fais", categories: WEB_SKILLS, icons: [Code, Database, LayoutGrid, Palette] },
  { eyebrow: "En formation", heading: "IT & infrastructure", categories: IT_SKILLS, icons: [Terminal, Network, Cloud, Cpu] },
];

export default function SkillsPage() {
  return (
    <PageShell>
      {groups.map((group) => (
        <Section key={group.heading} eyebrow={group.eyebrow} heading={group.heading}>
          <div className="grid gap-y-12 md:grid-cols-2 lg:grid-cols-4">
            {group.categories.map((category, i) => (
              <SkillCard key={category.category} icon={group.icons[i]} heading={category.category}>
                <ul className={`${muted} space-y-1`}>
                  {category.skills.map((skill) => (
                    <li key={skill.name}>{skill.name}</li>
                  ))}
                </ul>
              </SkillCard>
            ))}
          </div>
        </Section>
      ))}
    </PageShell>
  );
}

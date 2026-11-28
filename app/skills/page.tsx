import type { Metadata } from "next";
import { Card, PageShell, Section, Tags } from "@/components/page-shell";
import { IT_SKILLS, WEB_SKILLS } from "@/lib/constants";

export const metadata: Metadata = { title: "Compétences | Hassan Bacri KEITA" };

const groups = [
  { title: "Développement web (avancé)", categories: WEB_SKILLS },
  { title: "IT & infrastructure (en formation)", categories: IT_SKILLS },
];

export default function SkillsPage() {
  return (
    <PageShell title="Compétences" intro="Développement web et formation en cybersécurité.">
      {groups.map((group) => (
        <Section key={group.title} title={group.title}>
          {group.categories.map((category) => (
            <Card key={category.category} title={category.category}>
              {category.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{skill.name}</span>
                    <span className="text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </Card>
          ))}
        </Section>
      ))}
      <Section title="Certifications & formations">
        <Card title="En cours">
          <Tags items={["CEH (Certified Ethical Hacker)", "OSCP (Offensive Security)", "CompTIA Security+"]} />
        </Card>
        <Card title="Plateformes d'entraînement">
          <Tags items={["HackTheBox : 50+ machines résolues", "TryHackMe : 30+ modules complétés", "PortSwigger Web Security Academy"]} />
        </Card>
      </Section>
    </PageShell>
  );
}

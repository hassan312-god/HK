import type { Metadata } from "next";
import Link from "next/link";
import { Code, LayoutGrid, Network, Server, Shield, BarChart3 } from "lucide-react";
import { PageShell, Section, SkillCard, button, muted, title } from "@/components/page-shell";
import { IT_SERVICES, WEB_SERVICES } from "@/lib/constants";

export const metadata: Metadata = { title: "Services | Hassan Bacri KEITA" };

const groups = [
  { heading: "Développement web", icons: [Code, BarChart3, LayoutGrid], services: WEB_SERVICES.map((s) => ({ ...s, items: s.features })) },
  { heading: "IT & infrastructure", icons: [Server, Network, Shield], services: IT_SERVICES.map((s) => ({ ...s, items: s.deliverables })) },
];

export default function ServicesPage() {
  return (
    <PageShell>
      {groups.map((group) => (
        <Section key={group.heading} eyebrow="Services" heading={group.heading}>
          <div className="grid gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {group.services.map((service, i) => (
              <SkillCard key={service.id} icon={group.icons[i]} heading={service.title}>
                <p className={`${muted} mb-3`}>{service.description}</p>
                <p className={`${muted} mb-4 text-sm`}>{service.items.join(" · ")}</p>
                <div className="mt-auto">
                  <p className={`${title} font-bold`}>{service.pricing}</p>
                  <p className={`${muted} mb-4 text-xs`}>{service.pricingNote}</p>
                  <Link href="/contact" className={button}>Demander un devis</Link>
                </div>
              </SkillCard>
            ))}
          </div>
        </Section>
      ))}
    </PageShell>
  );
}

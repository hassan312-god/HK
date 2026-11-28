import type { Metadata } from "next";
import Link from "next/link";
import { Card, PageShell, Section, Tags } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { IT_SERVICES, WEB_SERVICES } from "@/lib/constants";

export const metadata: Metadata = { title: "Services | Hassan Bacri KEITA" };

const groups = [
  { title: "Développement web", services: WEB_SERVICES.map((s) => ({ ...s, items: s.features })) },
  { title: "IT & infrastructure", services: IT_SERVICES.map((s) => ({ ...s, items: s.deliverables })) },
];

export default function ServicesPage() {
  return (
    <PageShell title="Services" intro="Solutions en développement web, systèmes, réseaux et sécurité.">
      {groups.map((group) => (
        <Section key={group.title} title={group.title}>
          {group.services.map((service) => (
            <Card key={service.id} title={service.title}>
              <p className="text-sm text-muted-foreground">{service.description}</p>
              <Tags items={service.items} />
              <div className="mt-auto pt-2">
                <p className="font-bold text-primary">{service.pricing}</p>
                <p className="text-xs text-muted-foreground">{service.pricingNote}</p>
                <Button asChild className="mt-3 w-full">
                  <Link href="/contact">Demander un devis</Link>
                </Button>
              </div>
            </Card>
          ))}
        </Section>
      ))}
    </PageShell>
  );
}

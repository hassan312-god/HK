import type { Metadata } from "next";
import { Github, Linkedin, Mail, MapPin, Clock } from "lucide-react";
import ContactForm from "@/components/contact-form";
import { PageShell, Section } from "@/components/page-shell";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/lib/constants";

export const metadata: Metadata = { title: "Contact | Hassan Bacri KEITA" };

const infos = [
  { icon: Mail, text: PERSONAL_INFO.email },
  { icon: MapPin, text: PERSONAL_INFO.location },
  { icon: Clock, text: "lun.-ven. 9h-18h, sam. 10h-16h" },
];
const icons = { GitHub: Github, LinkedIn: Linkedin, Email: Mail };

export default function ContactPage() {
  return (
    <PageShell>
      <Section heading="Contactez-moi" lead="Un projet, une question ? Écrivez-moi par le formulaire.">
        <div className="grid gap-6 rounded-xl border bg-white p-4 shadow-md lg:grid-cols-7">
          <div className="rounded-lg bg-gray-900 p-8 text-white lg:col-span-3">
            <h3 className="mb-8 text-2xl font-semibold">Mes coordonnées</h3>
            <ul className="mb-10 space-y-4 font-semibold">
              {infos.map(({ icon: Icon, text }) => (
                <li key={text} className="flex gap-4"><Icon className="h-6 w-6 shrink-0" /><span className="break-all">{text}</span></li>
              ))}
            </ul>
            <div className="flex gap-5">
              {SOCIAL_LINKS.map((link) => {
                const Icon = icons[link.name];
                return (
                  <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.name}>
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>
          <div className="p-4 lg:col-span-4">
            <ContactForm />
          </div>
        </div>
      </Section>
    </PageShell>
  );
}

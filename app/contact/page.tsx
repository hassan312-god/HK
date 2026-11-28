import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import { PageShell } from "@/components/page-shell";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/lib/constants";

export const metadata: Metadata = { title: "Contact | Hassan Bacri KEITA" };

export default function ContactPage() {
  return (
    <PageShell title="Contact" intro="Discutons de votre projet.">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <p>
            <strong>Email :</strong>{" "}
            <a className="break-all text-primary underline" href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a>
          </p>
          <p><strong>Localisation :</strong> {PERSONAL_INFO.location}</p>
          <p><strong>Disponibilité :</strong> lun.-ven. 9h-18h, sam. 10h-16h</p>
          <ul className="flex gap-4">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.name}>
                <a className="underline hover:text-primary" href={link.url} target="_blank" rel="noopener noreferrer">{link.name}</a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </PageShell>
  );
}

"use client";

import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PERSONAL_INFO } from "@/lib/constants";

const field = "mt-1 w-full rounded-md border bg-background px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-ring";
const subjects = ["Développement Web", "Test d'intrusion", "Consultation", "Autre"];

export default function ContactForm() {
  // ouvre la messagerie du visiteur avec le message pré-rempli
  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(data.get("subject")));
    const body = encodeURIComponent(
      `Nom : ${data.get("name")}\nEmail : ${data.get("email")}\n\n${data.get("message")}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border bg-card p-5">
      <label className="block text-sm font-medium">
        Nom complet
        <input name="name" required className={field} />
      </label>
      <label className="block text-sm font-medium">
        Email
        <input name="email" type="email" required className={field} />
      </label>
      <label className="block text-sm font-medium">
        Sujet
        <select name="subject" required defaultValue="" className={field}>
          <option value="" disabled>Sélectionnez un sujet</option>
          {subjects.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label className="block text-sm font-medium">
        Message
        <textarea name="message" required rows={6} className={field} />
      </label>
      <Button type="submit" size="lg" className="w-full gap-2">
        <Send className="h-4 w-4" /> Envoyer le message
      </Button>
    </form>
  );
}

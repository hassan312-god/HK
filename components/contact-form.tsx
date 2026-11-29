"use client";

import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PERSONAL_INFO } from "@/lib/constants";

const field = "mt-1 w-full border-b border-gray-300 bg-transparent py-2 text-base font-normal focus:border-gray-900 focus:outline-none";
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
    <form onSubmit={onSubmit} className="space-y-6">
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
      <Button type="submit" className="w-full gap-2 bg-gray-900 text-xs font-bold uppercase text-white md:ml-auto md:flex md:w-fit">
        <Send className="h-4 w-4" /> Envoyer le message
      </Button>
    </form>
  );
}

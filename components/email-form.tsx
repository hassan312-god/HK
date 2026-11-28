"use client";

import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PERSONAL_INFO } from "@/lib/constants";

export default function EmailForm() {
  // ouvre la messagerie du visiteur, message pré-rempli
  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email"));
    const body = encodeURIComponent(`Bonjour, vous pouvez me répondre à : ${email}`);
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=Contact%20portfolio&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit} className="flex gap-2">
      <input name="email" type="email" required aria-label="Email" placeholder="email@domaine.com" className="min-w-0 flex-1 rounded-md border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
      <Button type="submit" className="gap-2">Envoyer <Send className="h-4 w-4" /></Button>
    </form>
  );
}

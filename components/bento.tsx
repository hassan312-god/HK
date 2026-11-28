"use client";

import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import Marquee from "@/components/magicui/marquee";
import RetroGrid from "@/components/magicui/retro-grid";
import Ripple from "@/components/magicui/ripple";
import { AnimatedSpan, Terminal, TypingAnimation } from "@/components/magicui/terminal";
import GlobeAndStars from "@/components/globe-and-stars";
import Hero from "@/components/hero";
import Orbit from "@/components/orbit";
import Technologies from "@/components/technologies";
import { Button } from "@/components/ui/button";
import { IT_PROJECTS, IT_SERVICES, PERSONAL_INFO, WEB_PROJECTS, WEB_SERVICES } from "@/lib/constants";

const fill = "absolute inset-0";
const fade = "[mask-image:linear-gradient(to_top,transparent_25%,#000_70%)]";

const features = [
  {
    key: "hero",
    className: "col-span-3 md:col-span-2",
    background: <div className={fill}><Hero /></div>,
  },
  {
    key: "about",
    name: "À propos",
    description: "Web, systèmes, réseaux et sécurité.",
    href: "/about",
    cta: "Mon parcours",
    className: "col-span-3 md:col-span-1",
    background: (
      <div className="absolute inset-x-0 top-0 flex h-3/5 flex-col items-center justify-center gap-3">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#F67011] to-[#873800] text-3xl font-bold text-white">
          {PERSONAL_INFO.initials}
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          Disponible en freelance
        </div>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 text-primary" /> {PERSONAL_INFO.location}
        </div>
      </div>
    ),
  },
  {
    key: "services",
    name: "Services",
    description: "Du site web à l'infrastructure.",
    href: "/services",
    cta: "Voir les tarifs",
    className: "col-span-3 md:col-span-1",
    background: (
      <Marquee pauseOnHover className="absolute top-8 [--duration:40s]">
        {[...WEB_SERVICES, ...IT_SERVICES].map((s) => (
          <figure key={s.id} className="w-44 rounded-xl border bg-muted/40 p-4">
            <figcaption className="font-bold">{s.title}</figcaption>
            <p className="mt-2 text-xs text-primary">{s.pricing}</p>
          </figure>
        ))}
      </Marquee>
    ),
  },
  {
    key: "skills",
    name: "Technologies",
    description: "Les outils avec lesquels je construis et j'apprends.",
    href: "/skills",
    cta: "Mes compétences",
    className: "col-span-3 md:col-span-2",
    background: (
      <div className="absolute left-1/2 top-0 aspect-square h-[68%] -translate-x-1/2">
        <Technologies />
      </div>
    ),
  },
  {
    key: "terminal",
    name: "IT & Sécurité",
    description: "Linux, réseaux et cybersécurité en formation.",
    href: "/skills",
    cta: "En savoir plus",
    className: "col-span-3 md:col-span-2",
    background: (
      <div className="absolute inset-x-4 top-4 flex justify-center">
        <Terminal className="max-w-md">
          <TypingAnimation>$ whoami</TypingAnimation>
          <AnimatedSpan>{PERSONAL_INFO.name}</AnimatedSpan>
          <AnimatedSpan className="text-primary">{PERSONAL_INFO.title}</AnimatedSpan>
          <AnimatedSpan className="text-green-500">✓ Prêt à collaborer</AnimatedSpan>
        </Terminal>
      </div>
    ),
  },
  {
    key: "orbit",
    name: "Stack",
    description: "Web, données et serveurs.",
    className: "col-span-3 md:col-span-1",
    background: <div className="absolute inset-x-0 top-0 h-3/4"><Orbit /></div>,
  },
  {
    key: "projects",
    name: "Projets",
    description: "Une sélection web et infrastructure.",
    href: "/projects",
    cta: "Tous les projets",
    className: "col-span-3",
    background: (
      <Marquee pauseOnHover className="absolute top-8 [--duration:35s]">
        {[...WEB_PROJECTS, ...IT_PROJECTS].map((p) => (
          <figure key={p.title} className="w-64 rounded-xl border bg-muted/40 p-4">
            <figcaption className="text-sm font-medium">{p.title}</figcaption>
            <p className="mt-2 line-clamp-3 text-xs text-muted-foreground">{p.description}</p>
          </figure>
        ))}
      </Marquee>
    ),
  },
  {
    key: "location",
    name: "Basé à Dakar",
    description: "Médina, Sénégal.",
    className: "col-span-3 md:col-span-2",
    background: <div className={`${fill} ${fade}`}><GlobeAndStars /></div>,
  },
  {
    key: "ideas",
    className: "col-span-3 md:col-span-1",
    background: (
      <div className={`${fill} flex items-center justify-center`}>
        <p className="z-10 p-5 text-center text-4xl font-medium tracking-tighter">
          Donnons vie à vos idées.
        </p>
        <Ripple />
      </div>
    ),
  },
  {
    key: "contact",
    className: "col-span-3",
    background: (
      <div className={`${fill} flex flex-col items-center justify-center gap-4 p-5 text-center`}>
        <h2 className="z-10 text-5xl font-semibold">Parlons-en.</h2>
        <p className="z-10 text-muted-foreground">Un projet, une question ? Écrivez-moi.</p>
        <Button asChild size="lg" className="z-10 gap-2">
          <Link href="/contact">Me contacter <Mail className="h-5 w-5" /></Link>
        </Button>
        <RetroGrid />
      </div>
    ),
  },
];

export function Bento() {
  return (
    <BentoGrid>
      {features.map(({ key, ...feature }) => (
        <BentoCard key={key} {...feature} />
      ))}
    </BentoGrid>
  );
}

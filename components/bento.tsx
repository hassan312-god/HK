"use client";

import Image from "next/image";
import { AnimatedBeamMultipleOutputs } from "@/components/animated-beam-multiple-outputs";
import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import Marquee from "@/components/magicui/marquee";
import RetroGrid from "@/components/magicui/retro-grid";
import Ripple from "@/components/magicui/ripple";
import { AnimatedSpan, Terminal, TypingAnimation } from "@/components/magicui/terminal";
import EmailForm from "@/components/email-form";
import GlobeAndStars from "@/components/globe-and-stars";
import Hero from "@/components/hero";
import Orbit from "@/components/orbit";
import SkillsDonut from "@/components/skills-donut";
import Technologies from "@/components/technologies";
import ThemeToggle from "@/components/theme-toggle";
import { IT_PROJECTS, PERSONAL_INFO, SOCIAL_LINKS, WEB_PROJECTS } from "@/lib/constants";

const fill = "absolute inset-0";
const fade = "[mask-image:linear-gradient(to_top,transparent_25%,#000_70%)]";
const tile = "rounded-xl border bg-muted/40 p-4";
const repo = `${SOCIAL_LINKS[0].url}/HK`;

const domains = [
  { name: "Web", body: "Des sites beaux, responsives et performants." },
  { name: "Systèmes", body: "Linux, services et serveurs." },
  { name: "Réseaux", body: "Configuration et dépannage." },
  { name: "Sécurité", body: "Audit et protection des systèmes." },
  { name: "IA", body: "Assistants vocaux et automatisation." },
];

const projects = [...WEB_PROJECTS, ...IT_PROJECTS];
const columns = [projects.slice(0, 3), projects.slice(3)];

const features = [
  {
    key: "hero",
    className: "col-span-3 md:col-span-2",
    background: (
      <>
        <div className={fill}><Hero /></div>
        <div className="absolute right-0 top-0 z-50"><ThemeToggle /></div>
      </>
    ),
  },
  {
    key: "about",
    name: "Je suis Hassan",
    description: "Développeur web et apprenti IT : web, Linux, réseaux et cybersécurité.",
    href: "/about",
    cta: "Mon parcours",
    className: "col-span-3 md:col-span-1",
    background: (
      <>
        <div className="absolute inset-x-0 top-0 h-3/4 [mask-image:linear-gradient(to_top,transparent_5%,#000_50%)]">
          <Image src="/portrait.png" alt={PERSONAL_INFO.name} fill priority sizes="(min-width: 768px) 340px, 100vw" className="object-cover object-top" />
        </div>
        <div className="absolute right-2 top-2 flex items-center gap-2 rounded-lg bg-background px-4 py-2 text-xs text-muted-foreground">
          <span className="h-3 w-3 animate-pulse rounded-full bg-emerald-400" /> disponible
        </div>
      </>
    ),
  },
  {
    key: "domains",
    name: "Domaines",
    description: "Résoudre des problèmes avec du code.",
    href: "/services",
    cta: "Voir les services",
    className: "col-span-3 md:col-span-1",
    background: (
      <Marquee pauseOnHover className="absolute top-8 [--duration:40s]">
        {domains.map((d) => (
          <figure key={d.name} className={`${tile} h-40 w-40`}>
            <figcaption className="text-lg font-bold">{d.name}</figcaption>
            <p className="mt-2 text-xs text-muted-foreground">{d.body}</p>
          </figure>
        ))}
      </Marquee>
    ),
  },
  {
    key: "skills",
    name: "Technologies",
    description: "Des technologies récentes et éprouvées pour des applications solides et sûres.",
    href: "/skills",
    cta: "Mes compétences",
    className: "col-span-3 md:col-span-2",
    background: (
      <div className={`absolute left-1/2 top-0 aspect-square h-full -translate-x-1/2 ${fade}`}>
        <Technologies />
      </div>
    ),
  },
  {
    key: "ai",
    name: "Intégrations IA",
    description: "Chatbots, assistants vocaux, automatisation et plus.",
    href: "/projects",
    cta: "Voir les projets",
    className: "col-span-3 md:col-span-2",
    background: (
      <AnimatedBeamMultipleOutputs className="absolute right-0 top-4 h-[300px] w-full !border-none !bg-transparent !shadow-none [mask-image:linear-gradient(to_top,transparent_10%,#000_100%)]" />
    ),
  },
  {
    key: "orbit",
    name: "Déploiements fluides",
    description: "Push, build, deploy.",
    className: "col-span-3 md:col-span-1",
    background: <div className={`${fill} ${fade}`}><Orbit /></div>,
  },
  {
    key: "location",
    name: "Portée mondiale",
    description: "Basé à Dakar, Médina. Disponible à distance.",
    className: "col-span-3",
    background: <div className={`${fill} ${fade}`}><GlobeAndStars /></div>,
  },
  {
    key: "stars",
    name: "GitHub Stars",
    description: "Ajoutez une étoile à ce dépôt pour me soutenir.",
    href: repo,
    cta: "Voir le dépôt",
    className: "col-span-3 md:col-span-1",
    background: (
      <div className="flex h-56 items-center justify-center">
        <a href={repo} target="_blank" rel="noopener noreferrer" aria-label="Dépôt GitHub" className={`${tile} shadow-xl`}>
          <Image src="/images/githubstar.webp" alt="" width={56} height={56} />
        </a>
      </div>
    ),
  },
  {
    key: "projects",
    name: "Mes projets",
    description: "Quelques réalisations avec les technologies ci-dessus.",
    href: "/projects",
    cta: "Tous les projets",
    className: "col-span-3 md:col-span-2",
    background: (
      <div className={`${fill} flex gap-1 px-1 ${fade}`}>
        {columns.map((column, i) => (
          <Marquee key={i} vertical pauseOnHover reverse={i === 1} className="w-full [--duration:30s]">
            {column.map((p) => (
              <figure key={p.title} className={`${tile} h-36 w-full`}>
                <figcaption className="font-medium">{p.title}</figcaption>
                <p className="mt-2 line-clamp-3 text-xs text-muted-foreground">{p.description}</p>
              </figure>
            ))}
          </Marquee>
        ))}
      </div>
    ),
  },
  {
    key: "terminal",
    name: "Outils de développement",
    description: "Des pratiques et des workflows modernes.",
    className: "col-span-3",
    background: (
      <div className="absolute inset-x-4 top-4 flex justify-center">
        <Terminal className="max-w-md">
          <TypingAnimation>$ npx create-next-app</TypingAnimation>
          <AnimatedSpan>✔ Création de l&apos;application...</AnimatedSpan>
          <AnimatedSpan>✔ Installation des dépendances...</AnimatedSpan>
          <AnimatedSpan className="text-green-500">✓ Prêt à coder.</AnimatedSpan>
        </Terminal>
      </div>
    ),
  },
  {
    key: "stats",
    name: "En chiffres",
    description: "Mes compétences web et IT, par catégorie.",
    href: "/skills",
    cta: "Le détail",
    className: "col-span-3 md:col-span-2",
    background: <div className={`${fill} ${fade}`}><SkillsDonut /></div>,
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
      <div className={`${fill} flex items-center justify-center p-5`}>
        <div className="z-10 flex w-full max-w-sm flex-col gap-2">
          <h2 className="text-5xl font-semibold">Contactez-moi.</h2>
          <p className="text-muted-foreground">Laissez votre email pour lancer la discussion.</p>
          <p className="text-xs text-muted-foreground">*Votre email ne sera jamais partagé.</p>
          <EmailForm />
        </div>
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

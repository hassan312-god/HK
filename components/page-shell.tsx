import Image from "next/image";
import { Roboto } from "next/font/google";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const roboto = Roboto({ subsets: ["latin"], weight: ["300", "400", "500", "700", "900"], display: "swap" });

export const title = "text-slate-800";
export const muted = "text-gray-500";
export const button =
  "inline-flex items-center justify-center rounded-lg bg-gray-900 px-6 py-3 text-xs font-bold uppercase text-white shadow-md transition-shadow hover:shadow-lg";

export function PageShell({ children }: { children: React.ReactNode }) {
  return <div className={cn(roboto.className, "px-6")}>{children}</div>;
}

export function Hero({ heading, lead, image, alt, children }: { heading: string; lead: string; image: string; alt: string; children?: React.ReactNode }) {
  return (
    <header className="grid min-h-[60vh] items-center gap-10 py-8 lg:grid-cols-2">
      <div className="row-start-2 lg:row-auto">
        <h1 className={cn(title, "mb-4 text-3xl font-semibold leading-tight lg:text-5xl")}>{heading}</h1>
        <p className={cn(muted, "mb-6 text-xl font-light leading-relaxed")}>{lead}</p>
        {children}
      </div>
      <div className="relative h-[24rem] w-full overflow-hidden rounded-xl lg:h-[34rem]">
        <Image src={image} alt={alt} fill priority sizes="(min-width: 1024px) 480px, 100vw" className="object-cover object-top" />
      </div>
    </header>
  );
}

export function Section({ eyebrow, heading, lead, children }: { eyebrow?: string; heading: string; lead?: string; children: React.ReactNode }) {
  return (
    <section className="py-16">
      <div className="mx-auto mb-14 max-w-3xl text-center">
        {eyebrow && <p className={cn(title, "mb-2 font-bold uppercase")}>{eyebrow}</p>}
        <h2 className={cn(title, "mb-4 text-4xl font-semibold")}>{heading}</h2>
        {lead && <p className={cn(muted, "text-xl font-light leading-relaxed")}>{lead}</p>}
      </div>
      {children}
    </section>
  );
}

export function SkillCard({ icon: Icon, heading, children }: { icon: LucideIcon; heading: string; children: React.ReactNode }) {
  return (
    <article className="flex flex-col items-center px-4 text-center">
      <div className="mb-6 grid h-12 w-12 place-items-center rounded-full bg-gray-900 text-white shadow">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className={cn(title, "mb-3 text-xl font-semibold")}>{heading}</h3>
      {children}
    </article>
  );
}

export function ResumeItem({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-gray-700 text-white shadow">
        <Icon className="h-6 w-6" />
      </div>
      <div className={muted}>{children}</div>
    </div>
  );
}

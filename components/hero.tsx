"use client";

import Link from "next/link";
import { FolderOpen, Mail } from "lucide-react";
import Meteors from "@/components/magicui/meteors";
import WordPullUp from "@/components/magicui/word-pull-up";
import BlurIn from "@/components/magicui/blur-in";
import { FadeIn } from "@/components/magicui/fade-in";
import { Button } from "@/components/ui/button";
import { PERSONAL_INFO } from "@/lib/constants";

export default function Hero() {
  return (
    <div className="relative flex h-full w-full items-center overflow-hidden rounded-lg">
      <div className="z-10 flex flex-col items-start p-6">
        <WordPullUp
          words={PERSONAL_INFO.name}
          className="text-left text-4xl leading-tight md:text-5xl md:leading-tight lg:text-5xl"
        />
        <BlurIn>
          <p className="mt-2 text-lg font-semibold text-primary">{PERSONAL_INFO.title}</p>
        </BlurIn>
        <FadeIn direction="down">
          <div className="mt-6 flex flex-wrap gap-2">
            <Button asChild size="lg">
              <Link href="/projects" className="gap-2">
                Mes projets <FolderOpen className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact" className="gap-2">
                Me contacter <Mail className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </FadeIn>
      </div>
      <Meteors />
    </div>
  );
}

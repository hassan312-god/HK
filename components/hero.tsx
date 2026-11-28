"use client";

import { Github, Mail } from "lucide-react";
import Meteors from "@/components/magicui/meteors";
import WordPullUp from "@/components/magicui/word-pull-up";
import BlurIn from "@/components/magicui/blur-in";
import { FadeIn } from "@/components/magicui/fade-in";
import { Button } from "@/components/ui/button";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/lib/constants";

export default function Hero() {
  return (
    <div className="relative flex h-full w-full items-center overflow-hidden rounded-lg">
      <div className="z-10 flex w-full flex-col items-start p-6">
        <WordPullUp words="Let's Cook" className="text-left text-5xl md:text-7xl" />
        <BlurIn>
          <p className="mt-2 max-w-sm text-lg text-muted-foreground">
            Je crée des expériences web full-stack soignées, agréables à utiliser et faciles à faire évoluer.
          </p>
        </BlurIn>
        <FadeIn direction="down">
          <div className="mt-6 flex w-full gap-2">
            <Button asChild size="lg" className="w-36 gap-2">
              <a href={SOCIAL_LINKS[0].url} target="_blank" rel="noopener noreferrer">
                GitHub <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button asChild size="lg" className="w-36 gap-2">
              <a href={`mailto:${PERSONAL_INFO.email}`}>
                Email <Mail className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </FadeIn>
      </div>
      <Meteors />
    </div>
  );
}

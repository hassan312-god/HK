"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Particles from "@/components/magicui/particles";
import Globe from "@/components/magicui/globe";

export default function GlobeAndStars() {
  const { resolvedTheme } = useTheme();
  const [dark, setDark] = useState(false);

  useEffect(() => setDark(resolvedTheme === "dark"), [resolvedTheme]);

  return (
    <div>
      <Particles className="" quantity={150} ease={80} color={dark ? "#ffffff" : "#808080"} refresh />
      <Globe dark={dark} />
    </div>
  );
}

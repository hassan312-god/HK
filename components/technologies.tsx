"use client";

import { IconCloud } from "@/components/magicui/icon-cloud";

// les logos noirs sont forcés en gris pour rester visibles dans les deux thèmes
const slugs = [
  "html5", "javascript", "typescript", "react", "nextdotjs/888888",
  "tailwindcss", "nodedotjs", "supabase", "firebase", "mysql", "linux",
  "ubuntu", "kalilinux", "nginx", "apache", "cisco", "python", "git",
  "github/888888", "vercel/888888",
];

const images = slugs.map((slug) => `https://cdn.simpleicons.org/${slug}`);

export default function Technologies() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <IconCloud images={images} />
    </div>
  );
}

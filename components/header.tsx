"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/theme-toggle";
import { NAVIGATION, PERSONAL_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = NAVIGATION.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      onClick={() => setOpen(false)}
      aria-current={pathname === item.href ? "page" : undefined}
      className={cn(
        "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent",
        pathname === item.href ? "text-primary" : "text-muted-foreground"
      )}
    >
      {item.name}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-[60] border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="text-2xl font-bold text-primary">
          {PERSONAL_INFO.initials}
        </Link>
        <nav className="hidden gap-1 md:flex">{links}</nav>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            className="p-2 md:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && <nav className="flex flex-col border-t p-2 md:hidden">{links}</nav>}
    </header>
  );
}

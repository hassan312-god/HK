"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Code, FolderOpen, Home, Mail, Menu, User, X } from "lucide-react";
import { NAVIGATION, PERSONAL_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

const icons = { Home, User, Code, FolderOpen, Briefcase, Mail };

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = NAVIGATION.map((item) => {
    const Icon = icons[item.icon];
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={() => setOpen(false)}
        aria-current={pathname === item.href ? "page" : undefined}
        className={cn("flex items-center gap-2 px-2 py-2 font-medium text-gray-900 hover:text-gray-600", pathname === item.href && "font-bold")}
      >
        <Icon className="h-4 w-4" />
        {item.name}
      </Link>
    );
  });

  return (
    <header className="sticky top-0 z-[60] bg-white px-6 py-3">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <Link href="/" className="text-lg font-bold text-slate-800">
          {PERSONAL_INFO.name}
        </Link>
        <nav className="hidden gap-3 text-sm lg:flex">{links}</nav>
        <button
          type="button"
          className="p-2 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && <nav className="mx-auto mt-3 flex max-w-5xl flex-col border-t pt-2 lg:hidden">{links}</nav>}
    </header>
  );
}

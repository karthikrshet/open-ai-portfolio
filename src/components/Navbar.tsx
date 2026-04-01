"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Command, Terminal as TerminalIcon } from "lucide-react";

const links = [
  { href: "/#experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/architecture", label: "Architecture" },
  { href: "/opensource", label: "Open Source" },
  { href: "/blog", label: "Blog" },
  { href: "/career-tools", label: "Career Tools" },
  { href: "/resume", label: "Resume" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-40 w-full border-b border-base-700/60 bg-base-950/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-lg font-bold text-white">
          karthik<span className="text-gradient">.dev</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-slate-400 transition hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
            className="pill hidden gap-2 sm:flex hover:border-electric-500/60 transition"
          >
            <Command size={13} /> <span>Cmd+K</span>
          </button>
          <Link href="/#terminal" className="pill hidden md:flex hover:border-electric-500/60 transition">
            <TerminalIcon size={13} />
          </Link>
          <button className="md:hidden text-slate-300" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-base-700/60 bg-base-950 px-6 py-4 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-base-900"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

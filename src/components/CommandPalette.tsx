"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  FolderGit2,
  Briefcase,
  Network,
  Github,
  BookOpen,
  FileText,
  Mail,
  Sparkles,
  TerminalSquare,
} from "lucide-react";

const items = [
  { icon: FolderGit2, label: "View All Projects", href: "/projects" },
  { icon: Briefcase, label: "View Experience", href: "/#experience" },
  { icon: Network, label: "Architecture Gallery", href: "/architecture" },
  { icon: Github, label: "Open Source Dashboard", href: "/opensource" },
  { icon: BookOpen, label: "Read the Blog", href: "/blog" },
  { icon: Sparkles, label: "Career Command Center", href: "/career-tools" },
  { icon: FileText, label: "View Resume", href: "/resume" },
  { icon: TerminalSquare, label: "Open Terminal", href: "/#terminal" },
  { icon: Mail, label: "Contact", href: "/#contact" },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const onSelect = useCallback(
    (href: string) => {
      setOpen(false);
      if (href.startsWith("/#")) {
        router.push("/");
        setTimeout(() => {
          document.getElementById(href.slice(2))?.scrollIntoView({ behavior: "smooth" });
        }, 150);
      } else {
        router.push(href);
      }
    },
    [router]
  );

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const custom = () => setOpen(true);
    document.addEventListener("keydown", down);
    window.addEventListener("open-command-palette", custom);
    return () => {
      document.removeEventListener("keydown", down);
      window.removeEventListener("open-command-palette", custom);
    };
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 pt-[15vh] backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-lg">
        <Command
          className="overflow-hidden rounded-xl border border-base-700 bg-base-900 shadow-2xl shadow-black/50"
          label="Command menu"
        >
          <Command.Input
            autoFocus
            placeholder="Jump to a section, project, or tool..."
            className="w-full border-b border-base-700 bg-transparent px-4 py-3.5 text-sm text-white outline-none placeholder:text-slate-500"
          />
          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="px-3 py-4 text-sm text-slate-500">No results found.</Command.Empty>
            {items.map((item) => (
              <Command.Item
                key={item.href}
                onSelect={() => onSelect(item.href)}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 aria-selected:bg-base-800 aria-selected:text-white"
              >
                <item.icon size={16} className="text-cyanAccent-400" />
                {item.label}
              </Command.Item>
            ))}
          </Command.List>
        </Command>
      </div>
    </div>
  );
}

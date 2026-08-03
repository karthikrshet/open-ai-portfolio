"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { profile, experience } from "@/data/profile";
import { projects } from "@/data/projects";

type Line = { type: "input" | "output"; text: string };

const COMMANDS = ["help", "projects", "experience", "skills", "github", "resume", "contact", "blog", "architecture", "clear"];

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { type: "output", text: `Welcome to ${profile.name}'s console. Type 'help' to see available commands.` },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  function run(cmdRaw: string) {
    const cmd = cmdRaw.trim().toLowerCase();
    if (!cmd) return;
    const newLines: Line[] = [...lines, { type: "input", text: cmd }];

    switch (cmd) {
      case "help":
        newLines.push({
          type: "output",
          text: `Available commands:\n  help         show this list\n  projects     list featured projects\n  experience   show work experience\n  skills       show technical skills\n  github       open GitHub profile\n  resume       go to resume page\n  contact      show contact info\n  blog         go to the blog\n  architecture go to the architecture gallery\n  clear        clear the terminal`,
        });
        break;
      case "projects":
        newLines.push({
          type: "output",
          text: projects.map((p) => `• ${p.name} — ${p.tagline}`).join("\n"),
        });
        break;
      case "experience":
        newLines.push({
          type: "output",
          text: experience.map((e) => `• ${e.role} @ ${e.company} (${e.period})`).join("\n"),
        });
        break;
      case "skills":
        newLines.push({
          type: "output",
          text: Object.keys(profile.skills).join(", "),
        });
        break;
      case "github":
        newLines.push({ type: "output", text: `Opening ${profile.links.github} ...` });
        window.open(profile.links.github, "_blank");
        break;
      case "resume":
        newLines.push({ type: "output", text: "Navigating to /resume ..." });
        router.push("/resume");
        break;
      case "contact":
        newLines.push({
          type: "output",
          text: `Email: ${profile.email}\nLinkedIn: ${profile.links.linkedin}\nGitHub: ${profile.links.github}`,
        });
        break;
      case "blog":
        newLines.push({ type: "output", text: "Navigating to /blog ..." });
        router.push("/blog");
        break;
      case "architecture":
        newLines.push({ type: "output", text: "Navigating to /architecture ..." });
        router.push("/architecture");
        break;
      case "clear":
        setLines([]);
        setInput("");
        return;
      default:
        newLines.push({ type: "output", text: `command not found: ${cmd}. Type 'help' for options.` });
    }
    setLines(newLines);
    setHistory((h) => [...h, cmd]);
    setHistoryIndex(-1);
    setInput("");
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") run(input);
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const idx = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(idx);
      setInput(history[idx]);
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      const idx = historyIndex + 1;
      if (idx >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(idx);
        setInput(history[idx]);
      }
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const match = COMMANDS.find((c) => c.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    }
  }

  return (
    <section id="terminal" className="border-b border-base-700/60 py-14 md:py-20">
      <div className="container-page">
        <p className="pill mb-4 w-fit">Developer Console</p>
        <h2 className="section-heading mb-6">Try the terminal</h2>
        <div
          onClick={() => inputRef.current?.focus()}
          className="cursor-text rounded-xl border border-base-700 bg-black/60 font-mono text-sm shadow-inner"
        >
          <div className="flex items-center gap-1.5 border-b border-base-700 px-4 py-2.5">
            <span className="h-3 w-3 rounded-full bg-red-500/70" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
            <span className="h-3 w-3 rounded-full bg-green-500/70" />
            <span className="ml-3 text-xs text-slate-500">karthik@portfolio:~</span>
          </div>
          <div className="max-h-80 space-y-2 overflow-y-auto p-4">
            {lines.map((l, i) => (
              <div key={i}>
                {l.type === "input" ? (
                  <p className="text-cyanAccent-400">
                    <span className="text-emerald-400">➜</span> {l.text}
                  </p>
                ) : (
                  <p className="whitespace-pre-wrap text-slate-400">{l.text}</p>
                )}
              </div>
            ))}
            <div className="flex items-center gap-2">
              <span className="text-emerald-400">➜</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                className="flex-1 bg-transparent text-white outline-none"
                autoComplete="off"
                spellCheck={false}
                placeholder="type a command..."
              />
            </div>
            <div ref={bottomRef} />
          </div>
        </div>
      </div>
    </section>
  );
}

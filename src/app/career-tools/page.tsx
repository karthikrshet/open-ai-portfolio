"use client";

import { useState } from "react";
import {
  FileSearch,
  Target,
  MessagesSquare,
  Map,
  Mail,
  Linkedin,
  DollarSign,
  Loader2,
  Send,
} from "lucide-react";
import type { ToolMode } from "@/app/api/career-tools/route";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const TOOLS: { mode: ToolMode; label: string; icon: typeof FileSearch; placeholder: string }[] = [
  { mode: "ats-review", label: "ATS Resume Review", icon: FileSearch, placeholder: "Paste a job description to check Karthik's resume fit against it..." },
  { mode: "job-match", label: "Job Match Score", icon: Target, placeholder: "Paste a job description to score the match..." },
  { mode: "interview-sim", label: "Interview Simulator", icon: MessagesSquare, placeholder: "Describe the role (e.g. 'Staff AI Engineer at a Series B startup')..." },
  { mode: "career-roadmap", label: "Career Roadmap", icon: Map, placeholder: "State a target, e.g. 'Staff AI Engineer in 18 months'..." },
  { mode: "cover-letter", label: "Cover Letter Generator", icon: Mail, placeholder: "Paste the job description to draft a cover letter for..." },
  { mode: "linkedin-analyzer", label: "LinkedIn Analyzer", icon: Linkedin, placeholder: "Paste a LinkedIn headline/summary to review..." },
  { mode: "salary-predictor", label: "Salary Predictor", icon: DollarSign, placeholder: "State target role + location, e.g. 'Senior AI Engineer, Bengaluru'..." },
];

export default function CareerToolsPage() {
  const [active, setActive] = useState<ToolMode>("ats-review");
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<{ role: "user" | "assistant"; content: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const tool = TOOLS.find((t) => t.mode === active)!;

  async function run() {
    if (!input.trim() || loading) return;
    const nextHistory = [...history, { role: "user" as const, content: input }];
    setHistory(nextHistory);
    setLoading(true);
    const currentInput = input;
    setInput("");
    try {
      const res = await fetch("/api/career-tools", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: active, input: currentInput, history: nextHistory.slice(-6) }),
      });
      const data = await res.json();
      setHistory((h) => [...h, { role: "assistant", content: res.ok ? data.answer : `⚠️ ${data.error}` }]);
    } catch {
      setHistory((h) => [...h, { role: "assistant", content: "⚠️ Network error." }]);
    } finally {
      setLoading(false);
    }
  }

  function switchTool(mode: ToolMode) {
    setActive(mode);
    setHistory([]);
    setInput("");
  }

  return (
    <div className="container-page py-16">
      <p className="pill mb-4 w-fit">Career Command Center</p>
      <h1 className="section-heading mb-2">AI-Powered Career Tools</h1>
      <p className="mb-10 max-w-2xl text-slate-400">
     Each tool below is a real AI-powered agent grounded in Karthik's actual resume and project context via retrieval.
      </p>

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="space-y-1.5 lg:col-span-1">
          {TOOLS.map((t) => (
            <button
              key={t.mode}
              onClick={() => switchTool(t.mode)}
              className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                active === t.mode ? "bg-base-800 text-white" : "text-slate-400 hover:bg-base-900"
              }`}
            >
              <t.icon size={15} className="text-cyanAccent-400" /> {t.label}
            </button>
          ))}
        </div>

        <div className="card-surface flex flex-col rounded-2xl p-5 lg:col-span-3">
          <div className="mb-4 min-h-[280px] flex-1 space-y-3 overflow-y-auto">
            {history.length === 0 && (
              <p className="text-sm text-slate-500">Enter details below to run the {tool.label} tool.</p>
            )}
            {history.map((m, i) => (
  <div
    key={i}
    className={`rounded-xl px-4 py-3 text-sm ${
      m.role === "user"
        ? "bg-electric-600/15 text-white"
        : "bg-base-800 text-slate-200"
    }`}
  >
    {m.role === "user" ? (
      m.content
    ) : (
      <div className="markdown-chat">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            a: ({ href, children }) => (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-400 underline hover:text-blue-300"
              >
                {children}
              </a>
            ),
            strong: ({ children }) => (
              <strong className="font-bold text-white">
                {children}
              </strong>
            ),
          }}
        >
          {m.content}
        </ReactMarkdown>
      </div>
    )}
  </div>
))}
            {loading && (
              <p className="flex items-center gap-2 text-xs text-slate-500">
                <Loader2 size={12} className="animate-spin" /> thinking...
              </p>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              run();
            }}
            className="flex items-end gap-2 border-t border-base-700 pt-4"
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={tool.placeholder}
              rows={3}
              className="flex-1 resize-none rounded-lg bg-base-950 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-600"
            />
            <button
              type="submit"
              disabled={loading}
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-electric-600 text-white disabled:opacity-50"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

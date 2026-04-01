"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Sparkles, X, Send, Loader2 } from "lucide-react";
import clsx from "clsx";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
type Msg = { role: "user" | "assistant"; content: string; sources?: { id: string; label: string }[] };

const SUGGESTIONS = [
  "How did Karthik build Career Agents?",
  "What is he strongest in technically?",
  "Show projects using Next.js",
  "What's his experience with payments?",
];

export default function RecruiterChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hi — I'm the AI Recruiter Assistant, trained on Karthik's resume, projects, and blog. Ask me anything a hiring manager would want to know.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  async function send(text: string) {
    if (!text.trim() || loading) return;
    const nextMessages: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: nextMessages.slice(-6).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessages((m) => [...m, { role: "assistant", content: `⚠️ ${data.error}` }]);
      } else {
        setMessages((m) => [...m, { role: "assistant", content: data.answer, sources: data.sources }]);
      }
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "⚠️ Network error. Please try again." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full shadow-lg shadow-electric-500/30 transition hover:scale-105"
        aria-label="Open AI Recruiter Assistant"
      >
        {open ? (
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-electric-500 to-indigoAccent-500 text-white">
            <X size={22} />
          </span>
        ) : (
          <span className="relative h-14 w-14">
            <Image
              src="/images/karthik-avatar.jpg"
              alt="Chat with the AI Recruiter Assistant"
              width={56}
              height={56}
              className="h-14 w-14 rounded-full border-2 border-base-700 object-cover"
            />
            <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 ring-2 ring-base-950" />
            <span className="absolute -top-1 -left-1 flex h-5 w-5 items-center justify-center rounded-full bg-electric-500 ring-2 ring-base-950">
              <Sparkles size={10} className="text-white" />
            </span>
          </span>
        )}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-40 flex h-[520px] w-[92vw] max-w-sm flex-col overflow-hidden rounded-2xl border border-base-700 bg-base-900/95 shadow-2xl shadow-black/50 backdrop-blur">
          <div className="flex items-center gap-2.5 border-b border-base-700 px-4 py-3">
            <span className="relative h-8 w-8 flex-shrink-0">
              <Image
                src="/images/karthik-avatar.jpg"
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 rounded-full object-cover"
              />
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-base-900" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">AI Recruiter Assistant</p>
              <p className="text-[11px] text-slate-500">RAG over resume, projects & blog</p>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
            {messages.map((m, i) => (
              <div key={i} className={clsx("flex flex-col", m.role === "user" ? "items-end" : "items-start")}>
                <div className={clsx("flex max-w-[90%] items-end gap-2", m.role === "user" && "flex-row-reverse")}>
                  {m.role === "assistant" && (
                    <Image
                      src="/images/karthik-avatar.jpg"
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px] flex-shrink-0 rounded-full object-cover"
                    />
                  )}
                  <div
                    className={clsx(
                      "whitespace-pre-wrap rounded-xl px-3 py-2 text-sm",
                      m.role === "user" ? "bg-electric-600/20 text-white" : "bg-base-800 text-slate-200"
                    )}
                  >
             <div
  className={clsx(
    "rounded-xl px-3 py-2 text-sm",
    m.role === "user"
      ? "bg-electric-600/20 text-white"
      : "bg-base-800 text-slate-200"
  )}
>
  <div className="markdown-chat">
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-400 hover:text-blue-300 underline"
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
</div>
                  </div>
                </div>
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {m.sources.map((s) => (
                    <span
  key={s.id}
  title={s.label}
  className="max-w-[180px] truncate rounded-full border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-[10px] font-medium text-blue-400"
>  
                       {s.label.length > 35
  ? s.label.slice(0, 35) + "..."
  : s.label}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Loader2 size={12} className="animate-spin" /> retrieving context & generating...
              </div>
            )}
          </div>
{messages.length <= 1 && (
  <div className="flex flex-wrap gap-2 px-4 pb-3">
    {SUGGESTIONS.map((s) => (
      <button
        key={s}
        onClick={() => send(s)}
        className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-400 transition hover:border-blue-400 hover:bg-blue-500/20 hover:text-blue-300"
      >
        {s}
      </button>
    ))}
  </div>
)}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-base-700 p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about his projects, stack, experience..."
              className="flex-1 rounded-lg bg-base-800 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-electric-600 text-white disabled:opacity-50"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

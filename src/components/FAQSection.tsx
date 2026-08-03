"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { faqs } from "@/data/faq";

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-base-700/60 py-14 md:py-20">
      <div className="container-page max-w-3xl">
        <p className="pill mb-4 w-fit">
          <HelpCircle size={13} /> Frequently Asked
        </p>
        <h2 className="section-heading mb-2">Questions recruiters ask</h2>
        <p className="mb-10 text-slate-400">
          The same answers here also power this site&apos;s structured data (FAQPage schema) and llms.txt file — so
          search engines, answer engines, and AI assistants all get consistent, quotable facts.
        </p>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="card-surface overflow-hidden rounded-xl">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left"
              >
                <span className="text-sm font-medium text-white">{faq.question}</span>
                <ChevronDown
                  size={16}
                  className={`flex-shrink-0 text-slate-500 transition-transform ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              {open === i && <p className="px-5 pb-4 text-sm text-slate-400">{faq.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
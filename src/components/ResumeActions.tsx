"use client";

import { Printer, FileDown } from "lucide-react";

export default function ResumeActions() {
  return (
    <div className="flex gap-2">
      <button onClick={() => window.print()} className="pill hover:border-cyanAccent-500/60">
        <Printer size={14} /> Print / Save as PDF
      </button>
      <a href="/resume.pdf" download className="pill hover:border-cyanAccent-500/60">
        <FileDown size={14} /> Download PDF
      </a>
    </div>
  );
}

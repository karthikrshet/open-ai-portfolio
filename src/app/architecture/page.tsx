"use client";

import { useState } from "react";
import { architectures } from "@/data/architectures";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";

export default function ArchitecturePage() {
  const [active, setActive] = useState(architectures[0].slug);
  const architecture = architectures.find((a) => a.slug === active)!;

  return (
    <div className="container-page py-16">
      <p className="pill mb-4 w-fit">Engineering Showcase</p>
      <h1 className="section-heading mb-2">System Design Gallery</h1>
      <p className="mb-4 max-w-2xl text-slate-400">
        Interactive, pan-and-zoom architecture diagrams covering large-scale system design patterns, plus AI agent and
        multi-tenant SaaS architectures. Click any service to see its role, and check the panel for traffic estimates,
        database choices, scaling decisions, and trade-offs.
      </p>
      <p className="mb-10 max-w-2xl text-xs text-slate-500">
        Note: the well-known-company-inspired diagrams below are generic, publicly-documented conceptual patterns for
        teaching system design — illustrative approximations, not verbatim internal architectures.
      </p>

      <div className="mb-8 flex flex-wrap gap-2">
        {architectures.map((a) => (
          <button
            key={a.slug}
            onClick={() => setActive(a.slug)}
            className={`pill transition ${
              active === a.slug ? "border-cyanAccent-500 text-white" : "hover:border-cyanAccent-500/40"
            }`}
          >
            {a.name}
          </button>
        ))}
      </div>

      <ArchitectureDiagram architecture={architecture} />
    </div>
  );
}

"use client";

import { useRef, useState } from "react";
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react";
import type { Architecture, ArchNode } from "@/data/architectures";

const KIND_COLORS: Record<ArchNode["kind"], string> = {
  client: "#38bdf8",
  gateway: "#818cf8",
  service: "#22d3ee",
  db: "#f59e0b",
  cache: "#f472b6",
  queue: "#a78bfa",
  cdn: "#34d399",
  external: "#94a3b8",
};

export default function ArchitectureDiagram({ architecture }: { architecture: Architecture }) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [selected, setSelected] = useState<ArchNode | null>(null);
  const dragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });

  function onPointerDown(e: React.PointerEvent) {
    dragging.current = true;
    lastPos.current = { x: e.clientX, y: e.clientY };
  }
  function onPointerMove(e: React.PointerEvent) {
    if (!dragging.current) return;
    const dx = e.clientX - lastPos.current.x;
    const dy = e.clientY - lastPos.current.y;
    lastPos.current = { x: e.clientX, y: e.clientY };
    setPan((p) => ({ x: p.x + dx, y: p.y + dy }));
  }
  function onPointerUp() {
    dragging.current = false;
  }

  function reset() {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSelected(null);
  }

  const nodeById = (id: string) => architecture.nodes.find((n) => n.id === id);

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs text-slate-500">Drag to pan · Scroll buttons to zoom · Click a node for details</span>
          <div className="flex gap-1.5">
            <button onClick={() => setZoom((z) => Math.min(2.2, z + 0.2))} className="pill hover:border-cyanAccent-500/60">
              <ZoomIn size={13} />
            </button>
            <button onClick={() => setZoom((z) => Math.max(0.5, z - 0.2))} className="pill hover:border-cyanAccent-500/60">
              <ZoomOut size={13} />
            </button>
            <button onClick={reset} className="pill hover:border-cyanAccent-500/60">
              <Maximize2 size={13} />
            </button>
          </div>
        </div>

        <div
          className="relative h-[420px] touch-none overflow-hidden rounded-xl border border-base-700 bg-base-950"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
        >
          <svg
            viewBox="0 0 820 520"
            className="h-full w-full cursor-grab active:cursor-grabbing"
            style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: "center" }}
          >
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
              </marker>
            </defs>

            {architecture.edges.map((edge, i) => {
              const from = nodeById(edge.from);
              const to = nodeById(edge.to);
              if (!from || !to) return null;
              const midX = (from.x + to.x) / 2;
              const midY = (from.y + to.y) / 2;
              return (
                <g key={i}>
                  <line
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke="#334155"
                    strokeWidth={1.5}
                    markerEnd="url(#arrow)"
                  />
                  {edge.label && (
                    <text x={midX} y={midY - 6} fill="#64748b" fontSize={10} textAnchor="middle">
                      {edge.label}
                    </text>
                  )}
                </g>
              );
            })}

            {architecture.nodes.map((node) => (
              <g
                key={node.id}
                onClick={() => setSelected(node)}
                className="cursor-pointer"
                style={{ opacity: selected && selected.id !== node.id ? 0.55 : 1 }}
              >
                <rect
                  x={node.x - 70}
                  y={node.y - 24}
                  width={140}
                  height={48}
                  rx={10}
                  fill="#0d1220"
                  stroke={selected?.id === node.id ? KIND_COLORS[node.kind] : "#1c2333"}
                  strokeWidth={selected?.id === node.id ? 2 : 1}
                />
                <circle cx={node.x - 58} cy={node.y} r={4} fill={KIND_COLORS[node.kind]} />
                <text x={node.x - 46} y={node.y + 4} fill="#e2e8f0" fontSize={11.5} fontWeight={600}>
                  {node.label.length > 20 ? node.label.slice(0, 19) + "…" : node.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      <div className="card-surface rounded-xl p-5">
        {selected ? (
          <>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: KIND_COLORS[selected.kind] }} />
              <h4 className="font-display font-semibold text-white">{selected.label}</h4>
            </div>
            <p className="text-xs uppercase tracking-wide text-slate-500">{selected.kind}</p>
            <p className="mt-3 text-sm text-slate-400">{selected.detail}</p>
          </>
        ) : (
          <>
            <h4 className="mb-2 font-display font-semibold text-white">{architecture.name}</h4>
            <p className="text-sm text-slate-400">{architecture.summary}</p>
            <p className="mt-3 text-xs text-slate-500">Click any node in the diagram to inspect it.</p>
          </>
        )}

        <div className="mt-6 space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-cyanAccent-400">Traffic Estimate</p>
            <p className="mt-1 text-sm text-slate-400">{architecture.trafficEstimate}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-cyanAccent-400">Database Choices</p>
            <ul className="mt-1 space-y-1 text-sm text-slate-400">
              {architecture.databaseChoices.map((d, i) => (
                <li key={i}>• {d}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-cyanAccent-400">Scaling Decisions</p>
            <ul className="mt-1 space-y-1 text-sm text-slate-400">
              {architecture.scalingDecisions.map((d, i) => (
                <li key={i}>• {d}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-cyanAccent-400">Trade-offs</p>
            <ul className="mt-1 space-y-1 text-sm text-slate-400">
              {architecture.tradeoffs.map((d, i) => (
                <li key={i}>• {d}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

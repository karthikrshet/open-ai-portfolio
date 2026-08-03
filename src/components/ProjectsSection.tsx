"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section id="projects" className="border-b border-base-700/60 py-14 md:py-20">
      <div className="container-page">
        <p className="pill mb-4 w-fit">Proof of Engineering</p>
        <h2 className="section-heading mb-2">Featured Projects</h2>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <p className="max-w-2xl text-slate-400">
            Real systems, real architecture decisions, real trade-offs — not toy demos.
          </p>
          <Link href="/projects" className="flex items-center gap-1 text-sm font-medium text-cyanAccent-400 hover:gap-1.5 transition-all">
            View all {projects.length} projects <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {projects.filter((p) => p.featured).map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="card-surface group relative flex flex-col rounded-2xl p-6 transition hover:border-cyanAccent-500/40"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="pill">{p.category}</span>
                {p.links.github && (
                  <Link href={p.links.github} target="_blank" className="text-slate-500 hover:text-white">
                    <Github size={16} />
                  </Link>
                )}
              </div>
              <h3 className="font-display text-xl font-semibold text-white">{p.name}</h3>
              <p className="mt-1.5 text-sm text-slate-400">{p.tagline}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.slice(0, 5).map((s) => (
                  <span key={s} className="rounded-md bg-base-800 px-2 py-1 text-[11px] text-slate-300">
                    {s}
                  </span>
                ))}
              </div>
              <Link
                href={`/projects/${p.slug}`}
                className="mt-6 flex items-center gap-1 text-sm font-medium text-cyanAccent-400 group-hover:gap-2 transition-all"
              >
                View case study <ArrowUpRight size={14} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";

export const metadata = { title: "Projects" };

export default function AllProjectsPage() {
  return (
    <div className="container-page py-16">
      <p className="pill mb-4 w-fit">All Projects</p>
      <h1 className="section-heading mb-2">Every Project, Shipped or Open-Sourced</h1>
      <p className="mb-10 max-w-2xl text-slate-400">
        Featured case studies plus every real, public repository — pulled directly from{" "}
        <a href="https://github.com/karthikrshet" target="_blank" className="text-cyanAccent-400 hover:underline">
          github.com/karthikrshet
        </a>
        .
      </p>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <div key={p.slug} className="card-surface flex flex-col rounded-2xl p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="pill">{p.category}</span>
              <div className="flex gap-2">
                {p.links.github && (
                  <a href={p.links.github} target="_blank" className="text-slate-500 hover:text-white">
                    <Github size={15} />
                  </a>
                )}
                {p.links.live && (
                  <a href={p.links.live} target="_blank" className="text-slate-500 hover:text-white">
                    <ExternalLink size={15} />
                  </a>
                )}
              </div>
            </div>
            <h3 className="font-display text-lg font-semibold text-white">{p.name}</h3>
            <p className="mt-1.5 flex-1 text-sm text-slate-400">{p.tagline}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {p.stack.slice(0, 4).map((s) => (
                <span key={s} className="rounded-md bg-base-800 px-2 py-0.5 text-[11px] text-slate-300">
                  {s}
                </span>
              ))}
            </div>
            <Link
              href={`/projects/${p.slug}`}
              className="mt-4 flex items-center gap-1 text-sm font-medium text-cyanAccent-400 hover:gap-1.5 transition-all"
            >
              View case study <ArrowUpRight size={14} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

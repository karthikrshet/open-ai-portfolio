import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";
import type { Metadata } from "next";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return notFound();

  return (
    <div className="container-page py-16">
      <Link href="/#projects" className="mb-8 inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white">
        <ArrowLeft size={14} /> Back to projects
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="pill mb-3">{project.category}</span>
          <h1 className="font-display text-3xl font-bold text-white md:text-4xl">{project.name}</h1>
          <p className="mt-2 max-w-2xl text-lg text-slate-400">{project.tagline}</p>
        </div>
        <div className="flex gap-2">
          {project.links.github && (
            <a href={project.links.github} target="_blank" className="pill hover:border-cyanAccent-500/60">
              <Github size={14} /> GitHub
            </a>
          )}
          {project.links.live && (
            <a href={project.links.live} target="_blank" className="pill hover:border-cyanAccent-500/60">
              <ExternalLink size={14} /> Live
            </a>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span key={s} className="rounded-md bg-base-800 px-2 py-1 text-xs text-slate-300">
            {s}
          </span>
        ))}
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-white">Overview</h2>
            <p className="text-slate-400">{project.overview}</p>
          </section>
          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-white">Problem</h2>
            <p className="text-slate-400">{project.problem}</p>
          </section>
          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-white">Solution</h2>
            <p className="text-slate-400">{project.solution}</p>
          </section>
          <section>
            <h2 className="mb-3 font-display text-xl font-semibold text-white">Architecture</h2>
            <div className="card-surface rounded-xl p-5">
              <ol className="space-y-2">
                {project.architecture.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-400">
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-base-800 text-[11px] text-cyanAccent-400">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </section>
          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-white">Technical Challenges</h2>
            <ul className="space-y-2 text-slate-400">
              {project.challenges.map((c, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-slate-600" /> {c}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="mb-2 font-display text-xl font-semibold text-white">Results</h2>
            <ul className="space-y-2 text-slate-400">
              {project.results.map((r, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-emerald-500" /> {r}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="card-surface h-fit rounded-2xl p-5">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-cyanAccent-400">Role</p>
          <p className="text-sm text-slate-400">{project.role}</p>
          <div className="mt-5 border-t border-base-700 pt-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-cyanAccent-400">Ask the AI Assistant</p>
            <p className="text-sm text-slate-400">
              Try: &ldquo;How did Karthik build {project.name}?&rdquo; using the chat button in the bottom-right corner.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

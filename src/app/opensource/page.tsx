import OpenSourceDashboard from "@/components/OpenSourceDashboard";
import { openSourceHighlight } from "@/data/profile";
import { Github } from "lucide-react";

export const metadata = { title: "Open Source" };

export default function OpenSourcePage() {
  return (
    <div className="container-page py-16">
      <p className="pill mb-4 w-fit">Open Source</p>
      <h1 className="section-heading mb-2">GitHub Intelligence Dashboard</h1>
      <p className="mb-10 max-w-2xl text-slate-400">
        Live data pulled directly from the public GitHub API — repositories, languages, stars, and contribution
        activity, plus AI-generated insights about engineering patterns.
      </p>

      <div className="card-surface mb-10 rounded-2xl p-6">
        <div className="flex items-center gap-2">
          <Github size={18} className="text-cyanAccent-400" />
          <h2 className="font-display text-lg font-semibold text-white">Flagship: {openSourceHighlight.name}</h2>
        </div>
        <p className="mt-2 text-slate-400">{openSourceHighlight.description}</p>
        <a
          href={openSourceHighlight.url}
          target="_blank"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-cyanAccent-400 hover:underline"
        >
          View repository →
        </a>
      </div>

      <OpenSourceDashboard />
    </div>
  );
}

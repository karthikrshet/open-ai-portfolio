import { Network, Bot, Users, Rocket, GitBranch, Layers } from "lucide-react";

const pillars = [
  {
    icon: Layers,
    title: "Biggest Projects",
    body: "A multi-tenant EdTech SaaS platform (5 roles, RBAC, payments) and a distributed payment simulation with idempotent APIs and event-driven webhooks — both shipped to production, not prototypes.",
  },
  {
    icon: Network,
    title: "Architecture Expertise",
    body: "Designs for horizontal scalability, caching strategy, and data isolation from day one — evidenced across every featured project's architecture section.",
  },
  {
    icon: Bot,
    title: "AI Systems Expertise",
    body: "Built and open-sourced Career Agents, a multi-agent orchestration system, plus OpenAI-integrated content generation and interview-prep platforms.",
  },
  {
    icon: Users,
    title: "Leadership Experience",
    body: "Led and mentored 30+ engineers across 10+ live Agile projects, establishing sprint workflows, PR standards, and onboarding.",
  },
  {
    icon: Rocket,
    title: "Startup Experience",
    body: "Founded and scaled CodeMyFYP from zero to 15+ production applications and an AICTE-listed EdTech platform.",
  },
  {
    icon: GitBranch,
    title: "Open Source Credibility",
    body: "Public repositories including Career Agents, with real architecture, commit history, and documentation available for direct review.",
  },
];

export default function WhyHireSection() {
  return (
    <section className="border-b border-base-700/60 py-12 md:py-16">
      <div className="container-page">
        <p className="pill mb-4 w-fit">For Recruiters & Hiring Managers</p>
        <h2 className="section-heading mb-2">Why should this engineer be hired?</h2>
        <p className="mb-10 max-w-2xl text-slate-400">
          Built for Staff Engineer, Senior AI Engineer, Founding Engineer, and Engineering Manager conversations —
          every claim below links to evidence elsewhere on this site.
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="card-surface rounded-2xl p-5">
              <p.icon size={18} className="mb-3 text-cyanAccent-400" />
              <h3 className="font-display font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

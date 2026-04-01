import { profile, experience } from "@/data/profile";
import { projects } from "@/data/projects";
import ResumeActions from "@/components/ResumeActions";

export const metadata = { title: "Resume" };

export default function ResumePage() {
  return (
    <div className="container-page max-w-4xl py-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div>
          <p className="pill mb-4 w-fit">Resume</p>
          <h1 className="section-heading">Interactive Resume</h1>
        </div>
        <ResumeActions />
      </div>

      <div id="resume-content" className="card-surface rounded-2xl p-8 print:border-0 print:bg-white print:text-black print:shadow-none">
        <header className="border-b border-base-700 pb-6 print:border-black">
          <h2 className="font-display text-2xl font-bold text-white print:text-black">{profile.name}</h2>
          <p className="mt-1 text-sm text-slate-400 print:text-black">{profile.titles.join(" | ")}</p>
          <p className="mt-2 text-xs text-slate-500 print:text-black">
            {profile.email} · {profile.phone} · {profile.location}
          </p>
        </header>

        <section className="mt-6">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-cyanAccent-400 print:text-black">
            Professional Summary
          </h3>
          <p className="text-sm text-slate-400 print:text-black">{profile.summary}</p>
        </section>

        <section className="mt-6">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-cyanAccent-400 print:text-black">
            Technical Skills
          </h3>
          <div className="space-y-1 text-sm text-slate-400 print:text-black">
            {Object.entries(profile.skills).map(([category, items]) => (
              <p key={category}>
                <span className="font-medium text-slate-200 print:text-black">{category}:</span> {items.join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-cyanAccent-400 print:text-black">
            Experience
          </h3>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-white print:text-black">
                  {exp.role} — {exp.company}
                </span>
                <span className="text-slate-500 print:text-black">{exp.period}</span>
              </div>
              <ul className="mt-1 list-inside list-disc space-y-0.5 text-sm text-slate-400 print:text-black">
                {exp.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-6">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-cyanAccent-400 print:text-black">
            Selected Projects
          </h3>
          {projects.map((p) => (
            <div key={p.slug} className="mb-3">
              <p className="text-sm font-medium text-white print:text-black">{p.name}</p>
              <p className="text-sm text-slate-400 print:text-black">{p.tagline}</p>
            </div>
          ))}
        </section>

        <section className="mt-6">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-cyanAccent-400 print:text-black">
            Education
          </h3>
          {profile.education.map((e) => (
            <p key={e.degree} className="text-sm text-slate-400 print:text-black">
              {e.degree} — {e.school}, {e.location} ({e.period})
            </p>
          ))}
        </section>

        <section className="mt-6">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-cyanAccent-400 print:text-black">
            Achievements & Leadership
          </h3>
          <ul className="list-inside list-disc space-y-0.5 text-sm text-slate-400 print:text-black">
            {profile.achievements.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

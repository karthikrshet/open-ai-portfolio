"use client";

import { motion } from "framer-motion";
import { Rocket, GraduationCap } from "lucide-react";
import { experience } from "@/data/profile";

const icons = { rocket: Rocket, "graduation-cap": GraduationCap } as const;

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="border-b border-base-700/60 py-14 md:py-20">
      <div className="container-page">
        <p className="pill mb-4 w-fit">Career</p>
        <h2 className="section-heading mb-2">Work Experience</h2>
        <p className="mb-10 max-w-2xl text-slate-400">
          End-to-end ownership across product, architecture, and delivery — from founding a company to shipping
          production AI systems.
        </p>

        <div className="relative space-y-6 border-l border-base-700 pl-6 md:pl-8">
          {experience.map((exp, i) => {
            const Icon = icons[exp.icon as keyof typeof icons] ?? Rocket;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="relative"
              >
                <span className="absolute -left-[37px] flex h-7 w-7 items-center justify-center rounded-full border border-cyanAccent-500/50 bg-base-900 md:-left-[41px]">
                  <Icon size={13} className="text-cyanAccent-400" />
                </span>
                <div className="card-surface rounded-2xl p-4 md:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-white">{exp.role}</h3>
                    <span className="text-xs text-slate-500">{exp.period}</span>
                  </div>
                  <a href={exp.url} target="_blank" className="text-sm text-cyanAccent-400 hover:underline">
                    {exp.company}
                  </a>
                  <p className="mt-1 text-xs text-slate-500">{exp.location}</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-400">
                    {exp.bullets.map((b, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-slate-600" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="rounded-md bg-base-800 px-2 py-1 text-[11px] text-slate-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { profile } from "@/data/profile";
import { Rocket, Code2, Brain, GitBranch } from "lucide-react";

const badges = [
  { icon: Brain, label: "MCA Graduate" },
  { icon: Rocket, label: "Founder & CEO, CodeMyFYP" },
  { icon: Code2, label: "Full Stack Engineer" },
  { icon: GitBranch, label: "Open Source Contributor" },
];

export default function About() {
  return (
    <section id="about" className="border-b border-base-700/60 py-14 md:py-20">
      <div className="container-page">
        <p className="pill mb-4 w-fit">About</p>
        <div className="flex flex-col gap-8 md:flex-row md:items-start">
          <Image
            src="/images/karthik.jpg"
            alt={profile.name}
            width={220}
            height={260}
            className="mx-auto h-48 w-36 flex-shrink-0 rounded-2xl border border-base-700 object-cover sm:h-56 sm:w-44 md:mx-0 md:h-64 md:w-52"
          />
          <div>
            <h2 className="section-heading mb-6">Engineer, founder, and systems thinker</h2>
            <p className="max-w-3xl text-slate-400">{profile.summary}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              {badges.map((b) => (
                <span key={b.label} className="pill">
                  <b.icon size={13} className="text-cyanAccent-400" /> {b.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(profile.skills).map(([category, items], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              className="card-surface rounded-xl p-4"
            >
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-cyanAccent-400">
                {category}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {items.map((skill) => (
                  <span key={skill} className="rounded-md bg-base-800 px-2 py-1 text-[11px] text-slate-300">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

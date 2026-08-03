"use client";

import { motion } from "framer-motion";
import { Award, Trophy } from "lucide-react";
import { profile } from "@/data/profile";

export default function CertificationsSection() {
  return (
    <section id="achievements" className="border-b border-base-700/60 py-14 md:py-20">
      <div className="container-page">
        <p className="pill mb-4 w-fit">Recognition</p>
        <h2 className="section-heading mb-10">Certifications &amp; Achievements</h2>

        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-cyanAccent-400">
              <Award size={15} /> Certifications
            </p>
            <div className="space-y-3">
              {profile.certifications.map((c, i) => (
                <motion.div
                  key={c.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  className="card-surface flex items-center justify-between rounded-xl px-4 py-3"
                >
                  <span className="text-sm text-slate-300">{c.name}</span>
                  {c.year && <span className="text-xs text-slate-500">{c.year}</span>}
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-cyanAccent-400">
              <Trophy size={15} /> Achievements &amp; Leadership
            </p>
            <div className="space-y-3">
              {profile.achievements.map((a, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  className="card-surface rounded-xl px-4 py-3 text-sm text-slate-300"
                >
                  {a}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

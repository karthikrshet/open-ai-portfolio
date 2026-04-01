"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, FileDown, FolderGit2, Mail, BadgeCheck } from "lucide-react";
import AnimatedStats from "./AnimatedStats";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-base-700/30 min-h-screen flex items-center">
      <div className="container-page relative py-24 md:py-32 w-full">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex items-center gap-3"
        >
          <div className="relative h-14 w-14 flex-shrink-0">
            <Image
              src="/images/karthik-avatar.jpg"
              alt={profile.name}
              width={56}
              height={56}
              className="h-14 w-14 rounded-full border-2 border-base-700 object-cover"
              priority
            />
            <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-electric-500 ring-2 ring-base-950">
              <BadgeCheck size={11} className="text-white" />
            </span>
          </div>
          <p className="text-slate-300">
            Hi, I&apos;m <span className="font-semibold text-white">Karthik</span>
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="pill mb-6 w-fit"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Open to Software Engineer / Ai Engineer roles
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="max-w-3xl font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl"
        >
          I Build <span className="text-gradient">AI Systems</span> That Replace Manual Work
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 max-w-xl text-lg text-slate-400"
        >
          {profile.subheadline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <Link
            href="/#projects"
            className="flex items-center gap-2 rounded-lg bg-electric-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-500"
          >
            Explore Projects <ArrowRight size={16} />
          </Link>
          <Link
            href="/architecture"
            className="flex items-center gap-2 rounded-lg border border-base-700 bg-base-900/60 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-cyanAccent-500/60"
          >
            <FolderGit2 size={16} /> View Case Studies
          </Link>
          <Link
            href="/resume"
            className="flex items-center gap-2 rounded-lg border border-base-700 bg-base-900/60 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-cyanAccent-500/60"
          >
            <FileDown size={16} /> Resume
          </Link>
          <Link
            href="/#contact"
            className="flex items-center gap-2 rounded-lg border border-base-700 bg-base-900/60 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-cyanAccent-500/60"
          >
            <Mail size={16} /> Contact
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-16"
        >
          <AnimatedStats />
        </motion.div>
      </div>
    </section>
  );
}

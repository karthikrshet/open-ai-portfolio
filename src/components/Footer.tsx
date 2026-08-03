import Link from "next/link";
import { Github, Linkedin, Mail, ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "@/data/profile";

const navColumns = [
  {
    heading: "Portfolio",
    links: [
      { label: "About", href: "/#about" },
      { label: "Experience", href: "/#experience" },
      { label: "Projects", href: "/#projects" },
      { label: "Certifications", href: "/#achievements" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "Architecture", href: "/architecture" },
      { label: "Open Source", href: "/opensource" },
      { label: "Blog", href: "/blog" },
      { label: "LeetCode", href: "/#leetcode" },
    ],
  },
  {
    heading: "Tools",
    links: [
      { label: "Career Tools", href: "/career-tools" },
      { label: "Resume", href: "/resume" },
      { label: "Terminal", href: "/#terminal" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
];

const socials = [
  { icon: Github, href: profile.links.github, label: "GitHub" },
  { icon: Linkedin, href: profile.links.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-base-700/60 bg-base-950">
      {/* Subtle top glow line */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(56,189,248,0.35), rgba(129,140,248,0.25), transparent)",
        }}
      />

      <div className="container-page py-12 md:py-16">
        {/* Top grid: brand + nav columns */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="font-display text-xl font-bold text-white">
              karthik<span className="text-gradient">.dev</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              {profile.subheadline}
            </p>
            <p className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin size={12} className="text-cyanAccent-400" />
              {profile.location}
            </p>

            {/* Social icons */}
            <div className="mt-5 flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-base-700 bg-base-900/60 text-slate-400 transition hover:border-cyanAccent-500/50 hover:text-white"
                >
                  <Icon size={16} />
                </Link>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {navColumns.map((col) => (
            <div key={col.heading}>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-cyanAccent-400">
                {col.heading}
              </p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="group flex items-center gap-1 text-sm text-slate-400 transition hover:text-white"
                    >
                      {l.label}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 transition group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-10 border-t border-base-700/50" />

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-slate-400">{profile.name}</span>. All rights
            reserved.
          </p>
          <p className="flex items-center gap-1">
            Built with{" "}
            <span className="mx-0.5 text-gradient font-semibold">Next.js</span>{" "}
            &amp; deployed on{" "}
            <Link
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-0.5 text-slate-400 hover:text-white transition"
            >
              Vercel
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

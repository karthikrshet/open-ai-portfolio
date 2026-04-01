import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-base-700/60 bg-base-950">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-10 md:flex-row">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {profile.name}.
        </p>
        <div className="flex items-center gap-4">
          <Link href={profile.links.github} target="_blank" className="text-slate-400 hover:text-white">
            <Github size={18} />
          </Link>
          <Link href={profile.links.linkedin} target="_blank" className="text-slate-400 hover:text-white">
            <Linkedin size={18} />
          </Link>
          {/* <Link href={profile.links.twitter} target="_blank" className="text-slate-400 hover:text-white">
            <Twitter size={18} />
          </Link> */}
          <Link href={`mailto:${profile.email}`} className="text-slate-400 hover:text-white">
            <Mail size={18} />
          </Link>
        </div>
      </div>
    </footer>
  );
}

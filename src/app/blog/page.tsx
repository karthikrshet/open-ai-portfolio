import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { ArrowUpRight, Clock } from "lucide-react";

export const metadata = { title: "Blog" };

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="container-page py-16">
      <p className="pill mb-4 w-fit">Technical Blog</p>
      <h1 className="section-heading mb-2">Engineering Notes</h1>
      <p className="mb-10 max-w-2xl text-slate-400">
        Writing on AI engineering, system design, and building in public — the AI Recruiter Assistant can answer
        questions about these posts too.
      </p>

      <div className="grid gap-5 md:grid-cols-2">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="card-surface group rounded-2xl p-6 transition hover:border-cyanAccent-500/40"
          >
            <span className="pill mb-3">{post.category}</span>
            <h2 className="font-display text-lg font-semibold text-white">{post.title}</h2>
            <p className="mt-2 text-sm text-slate-400">{post.excerpt}</p>
            <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <Clock size={12} /> {post.readingTime}
              </span>
              <span className="flex items-center gap-1 text-cyanAccent-400 group-hover:gap-1.5 transition-all">
                Read <ArrowUpRight size={12} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

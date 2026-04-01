"use client";

import { useEffect, useState } from "react";
import { Star, GitFork, Sparkles, Loader2 } from "lucide-react";
import type { GitHubRepo, GitHubUser } from "@/lib/github";
import { profile } from "@/data/profile";

export default function OpenSourceDashboard() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [insight, setInsight] = useState("");
  const [insightLoading, setInsightLoading] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${profile.githubUsername}`),
          fetch(`https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=100`),
        ]);
        if (userRes.ok) setUser(await userRes.json());
        if (reposRes.ok) {
          const data: GitHubRepo[] = await reposRes.json();
          setRepos(data.filter((r) => !r.fork).sort((a, b) => b.stargazers_count - a.stargazers_count));
        }
      } catch {
        // silently degrade — GitHub API rate limits or network issues
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const languages = repos.reduce<Record<string, number>>((acc, r) => {
    if (r.language) acc[r.language] = (acc[r.language] ?? 0) + 1;
    return acc;
  }, {});
  const topLanguages = Object.entries(languages).sort((a, b) => b[1] - a[1]);

  async function askInsight(question: string) {
    setInsightLoading(true);
    setInsight("");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question }),
      });
      const data = await res.json();
      setInsight(res.ok ? data.answer : `⚠️ ${data.error}`);
    } catch {
      setInsight("⚠️ Could not reach the AI insight engine.");
    } finally {
      setInsightLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        {user?.avatar_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.avatar_url} alt={user.login} className="h-20 w-20 rounded-2xl border border-base-700" />
        )}
        <div>
          <h3 className="font-display text-xl font-semibold text-white">
            {user?.name ?? profile.name} <span className="text-slate-500">@{profile.githubUsername}</span>
          </h3>
          <p className="mt-1 text-sm text-slate-400">{user?.bio ?? "Building AI systems and developer tools in public."}</p>
          <div className="mt-2 flex gap-4 text-xs text-slate-500">
            <span>{user?.public_repos ?? "—"} repos</span>
            <span>{user?.followers ?? "—"} followers</span>
            <span>{user?.following ?? "—"} following</span>
          </div>
        </div>
      </div>

      <div className="card-surface overflow-hidden rounded-xl p-4">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-cyanAccent-400">Contribution Heatmap</p>
        {/* Publicly embeddable contribution chart image (no auth token required) */}
        <div className="overflow-x-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://ghchart.rshah.org/06b6d4/${profile.githubUsername}`}
            alt={`${profile.githubUsername} GitHub contribution graph`}
            className="min-w-[600px]"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="card-surface rounded-xl p-4 md:col-span-1">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-cyanAccent-400">Languages Used</p>
          {loading ? (
            <p className="text-sm text-slate-500">Loading...</p>
          ) : topLanguages.length === 0 ? (
            <p className="text-sm text-slate-500">No public language data available.</p>
          ) : (
            <ul className="space-y-2">
              {topLanguages.map(([lang, count]) => (
                <li key={lang} className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">{lang}</span>
                  <span className="text-slate-500">{count} repos</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card-surface rounded-xl p-4 md:col-span-2">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-cyanAccent-400">Repositories</p>
          {loading ? (
            <p className="text-sm text-slate-500">Loading repositories...</p>
          ) : (
            <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
              {repos.slice(0, 12).map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  className="flex items-center justify-between rounded-lg border border-base-700 bg-base-900/60 px-3 py-2 transition hover:border-cyanAccent-500/40"
                >
                  <div>
                    <p className="text-sm font-medium text-white">{repo.name}</p>
                    {repo.description && <p className="text-xs text-slate-500">{repo.description}</p>}
                  </div>
                  <div className="flex flex-shrink-0 items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Star size={12} /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={12} /> {repo.forks_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="card-surface rounded-xl p-5">
        <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-cyanAccent-400">
          <Sparkles size={14} /> AI Insights
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            "What has Karthik been building recently?",
            "What technologies appear most often?",
            "What engineering strengths are visible?",
          ].map((q) => (
            <button
              key={q}
              onClick={() => askInsight(q)}
              className="rounded-full border border-base-700 px-3 py-1.5 text-xs text-slate-300 hover:border-cyanAccent-500/60 hover:text-white"
            >
              {q}
            </button>
          ))}
        </div>
        {insightLoading && (
          <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
            <Loader2 size={12} className="animate-spin" /> generating insight...
          </p>
        )}
        {insight && <p className="mt-3 whitespace-pre-wrap text-sm text-slate-300">{insight}</p>}
      </div>
    </div>
  );
}

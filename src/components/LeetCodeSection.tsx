"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Code2, Trophy, Zap, Target, TrendingUp, RefreshCw, Wifi, WifiOff } from "lucide-react";
import Link from "next/link";

const LEETCODE_URL = "https://leetcode.com/u/karthikrshet/";
const POLL_MS      = 2 * 60 * 1000; // 2 minutes

// ── Fallback so UI never shows empty while loading ───────────────────────────
const FALLBACK_STATS = {
  total: 274, easy: 68, medium: 155, hard: 51,
  ranking: 578207, totalSubmissions: 369,
  acceptedSubmissions: 361, acceptanceRate: 97.8,
  isFallback: true, fetchedAt: "",
};

type LCStats = typeof FALLBACK_STATS;

const difficultyConfig = (stats: LCStats) => [
  {
    label: "Easy",  count: stats.easy,   refTotal: 880,
    color: "#22c55e", glow: "rgba(34,197,94,0.40)",
    bg: "rgba(34,197,94,0.09)", border: "rgba(34,197,94,0.28)",
  },
  {
    label: "Medium", count: stats.medium, refTotal: 1850,
    color: "#f59e0b", glow: "rgba(245,158,11,0.40)",
    bg: "rgba(245,158,11,0.09)", border: "rgba(245,158,11,0.28)",
  },
  {
    label: "Hard",  count: stats.hard,   refTotal: 820,
    color: "#ef4444", glow: "rgba(239,68,68,0.40)",
    bg: "rgba(239,68,68,0.09)", border: "rgba(239,68,68,0.28)",
  },
];

const highlights = (stats: LCStats) => [
  { icon: Trophy,     label: "6× Coding Contest Winner",                                sub: "State-level competitions" },
  { icon: Target,     label: `${stats.acceptanceRate}% Acceptance Rate`,               sub: `${stats.acceptedSubmissions} of ${stats.totalSubmissions} submissions AC` },
  { icon: Zap,        label: `${stats.hard} Hard Problems`,                             sub: "Top difficulty tier solved" },
  { icon: TrendingUp, label: `${stats.total} Problems Solved`,                         sub: "Easy · Medium · Hard" },
];

// ── Animated progress bar ────────────────────────────────────────────────────
function AnimatedBar({
  count, refTotal, color, glow, delay, key: _key,
}: { count: number; refTotal: number; color: string; glow: string; delay: number; key?: string | number }) {
  const pct = Math.min(100, (count / refTotal) * 100);
  return (
    <div style={{ height: 6, borderRadius: 99, background: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
      <motion.div
        key={count}                                 // re-trigger when data refreshes
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 1.3, delay, ease: [0.16, 1, 0.3, 1] }}
        style={{ height: "100%", borderRadius: 99, background: color, boxShadow: `0 0 10px ${glow}` }}
      />
    </div>
  );
}

// ── Loading skeleton ─────────────────────────────────────────────────────────
function Skeleton({ w = "100%", h = 12 }: { w?: string; h?: number }) {
  return (
    <div
      style={{
        width: w, height: h, borderRadius: 6,
        background: "rgba(255,255,255,0.06)",
        animation: "pulse 2s cubic-bezier(0.4,0,0.6,1) infinite",
      }}
    />
  );
}

// ── Live indicator pill ───────────────────────────────────────────────────────
function LiveBadge({ live, refreshing, lastUpdated }: { live: boolean; refreshing: boolean; lastUpdated: string }) {
  const [timeAgo, setTimeAgo] = useState("");

  useEffect(() => {
    if (!lastUpdated) return;
    const update = () => {
      const diff = Math.floor((Date.now() - new Date(lastUpdated).getTime()) / 1000);
      if (diff < 10)   return setTimeAgo("just now");
      if (diff < 60)   return setTimeAgo(`${diff}s ago`);
      if (diff < 3600) return setTimeAgo(`${Math.floor(diff / 60)}m ago`);
      setTimeAgo(`${Math.floor(diff / 3600)}h ago`);
    };
    update();
    const id = setInterval(update, 15_000);
    return () => clearInterval(id);
  }, [lastUpdated]);

  return (
    <div className="flex items-center gap-2">
      <span
        style={{
          display: "inline-flex", alignItems: "center", gap: 5,
          fontSize: 11, fontWeight: 600, letterSpacing: "0.05em",
          padding: "3px 9px", borderRadius: 99,
          background: live ? "rgba(34,197,94,0.12)" : "rgba(239,68,68,0.12)",
          border: `1px solid ${live ? "rgba(34,197,94,0.35)" : "rgba(239,68,68,0.35)"}`,
          color: live ? "#22c55e" : "#ef4444",
        }}
      >
        {live ? <Wifi size={10} /> : <WifiOff size={10} />}
        {live ? "LIVE" : "OFFLINE"}
      </span>

      {refreshing && (
        <RefreshCw size={11} className="animate-spin text-slate-500" />
      )}

      {timeAgo && !refreshing && (
        <span style={{ fontSize: 10, color: "rgba(148,163,184,0.55)", letterSpacing: "0.04em" }}>
          Updated {timeAgo}
        </span>
      )}

      {/* Auto-refresh countdown ring */}
      <span
        title="Auto-refreshes every 2 minutes"
        style={{ fontSize: 10, color: "rgba(148,163,184,0.40)", letterSpacing: "0.03em" }}
      >
        · ↻ 2 min
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
export default function LeetCodeSection() {
  const [stats, setStats]         = useState<LCStats>(FALLBACK_STATS);
  const [loading, setLoading]     = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [live, setLive]           = useState(false);
  const intervalRef               = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  const fetchStats = useCallback(async (isInitial = false) => {
    if (isInitial) setLoading(true); else setRefreshing(true);
    try {
      const res = await fetch("/api/leetcode", { cache: "no-store" });
      if (res.ok) {
        const data: LCStats = await res.json();
        setStats(data);
        setLive(!data.isFallback);
      }
    } catch {
      // keep previous data; mark offline
      setLive(false);
    } finally {
      if (isInitial) setLoading(false); else setRefreshing(false);
    }
  }, []);

  // Initial fetch + 2-minute interval
  useEffect(() => {
    fetchStats(true);
    intervalRef.current = setInterval(() => fetchStats(false), POLL_MS);
    return () => clearInterval(intervalRef.current);
  }, [fetchStats]);

  const diff = difficultyConfig(stats);
  const hl   = highlights(stats);

  const rankingFormatted = stats.ranking.toLocaleString("en-US");

  return (
    <section id="leetcode" className="border-b border-base-700/30 py-20">
      <div className="container-page">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="pill mb-4 w-fit">
              <Code2 size={12} className="text-amber-400" />
              Competitive Programming
            </p>
            <h2 className="section-heading">
              LeetCode <span className="text-gradient">Performance</span>
            </h2>
            <p className="mt-3 max-w-xl text-slate-400">
              {loading
                ? "Loading real-time stats from LeetCode…"
                : `${stats.total} problems solved across all difficulty levels with a ${stats.acceptanceRate}% acceptance rate — consistent, high-quality solutions in DSA and system design.`
              }
            </p>

            {/* Live badge — only after first load */}
            {!loading && (
              <div className="mt-3">
                <LiveBadge
                  live={live}
                  refreshing={refreshing}
                  lastUpdated={stats.fetchedAt || new Date().toISOString()}
                />
              </div>
            )}
          </div>
          <Link
            href={LEETCODE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-400 transition hover:bg-amber-500/20 hover:border-amber-400/50"
          >
            View Profile <ExternalLink size={14} />
          </Link>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-5">

          {/* ── Left: SVG ring + rank ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="lg:col-span-2"
          >
            <div
              className="card-surface flex h-full flex-col items-center justify-center gap-6 rounded-2xl p-8"
              style={{ background: "rgba(3,7,18,0.55)" }}
            >
              {/* Concentric animated ring chart */}
              {loading ? (
                <div className="flex flex-col items-center gap-4">
                  <Skeleton w="190px" h={190} />
                  <div className="flex gap-6">
                    {[1,2,3].map(i => <Skeleton key={i} w="50px" h={40} />)}
                  </div>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stats.total}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="relative"
                  >
                    <svg width={190} height={190} viewBox="0 0 190 190">
                      {/* Track rings */}
                      <circle cx={95} cy={95} r={82} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={11} />
                      <circle cx={95} cy={95} r={65} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={11} />
                      <circle cx={95} cy={95} r={48} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={11} />

                      {/* Easy ring */}
                      <motion.circle
                        key={`easy-${stats.easy}`}
                        cx={95} cy={95} r={82} fill="none" stroke="#22c55e" strokeWidth={11}
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 82}`}
                        initial={{ strokeDashoffset: 2 * Math.PI * 82 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 82 * (1 - stats.easy / Math.max(stats.total, 1)) }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        transform="rotate(-90 95 95)"
                        style={{ filter: "drop-shadow(0 0 7px rgba(34,197,94,0.70))" }}
                      />
                      {/* Medium ring */}
                      <motion.circle
                        key={`medium-${stats.medium}`}
                        cx={95} cy={95} r={65} fill="none" stroke="#f59e0b" strokeWidth={11}
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 65}`}
                        initial={{ strokeDashoffset: 2 * Math.PI * 65 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 65 * (1 - stats.medium / Math.max(stats.total, 1)) }}
                        transition={{ duration: 1.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                        transform="rotate(-90 95 95)"
                        style={{ filter: "drop-shadow(0 0 7px rgba(245,158,11,0.70))" }}
                      />
                      {/* Hard ring */}
                      <motion.circle
                        key={`hard-${stats.hard}`}
                        cx={95} cy={95} r={48} fill="none" stroke="#ef4444" strokeWidth={11}
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 48}`}
                        initial={{ strokeDashoffset: 2 * Math.PI * 48 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 48 * (1 - stats.hard / Math.max(stats.total, 1)) }}
                        transition={{ duration: 1.9, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        transform="rotate(-90 95 95)"
                        style={{ filter: "drop-shadow(0 0 7px rgba(239,68,68,0.70))" }}
                      />

                      {/* Centre text */}
                      <text x={95} y={89} textAnchor="middle" fill="white" fontSize={34} fontWeight={800}>
                        {stats.total}
                      </text>
                      <text x={95} y={106} textAnchor="middle" fill="rgba(148,163,184,0.75)" fontSize={11}>
                        SOLVED
                      </text>
                    </svg>
                  </motion.div>
                </AnimatePresence>
              )}

              {/* Legend */}
              {loading ? (
                <div className="flex gap-6">
                  {[1,2,3].map(i => <Skeleton key={i} w="44px" h={36} />)}
                </div>
              ) : (
                <div className="flex gap-6">
                  {[
                    { color: "#22c55e", label: "Easy",   count: stats.easy },
                    { color: "#f59e0b", label: "Medium", count: stats.medium },
                    { color: "#ef4444", label: "Hard",   count: stats.hard },
                  ].map((d) => (
                    <div key={d.label} className="flex flex-col items-center gap-1">
                      <span style={{ fontSize: 22, fontWeight: 800, color: d.color, lineHeight: 1 }}>{d.count}</span>
                      <span style={{ fontSize: 10, color: "rgba(148,163,184,0.65)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{d.label}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Ranking */}
              <div className="w-full rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-center">
                <p className="mb-1 text-xs uppercase tracking-widest text-slate-500">Global Ranking</p>
                {loading ? (
                  <Skeleton w="80px" h={24} />
                ) : (
                  <motion.p
                    key={stats.ranking}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xl font-bold text-amber-400"
                  >
                    #{rankingFormatted}
                  </motion.p>
                )}
              </div>
            </div>
          </motion.div>

          {/* ── Right: bars + highlights ── */}
          <div className="flex flex-col gap-6 lg:col-span-3">

            {/* Difficulty breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="card-surface rounded-2xl p-6"
              style={{ background: "rgba(3,7,18,0.55)" }}
            >
              <p className="mb-5 text-sm font-semibold text-slate-300">Difficulty Breakdown</p>
              <div className="space-y-5">
                {loading ? (
                  [1,2,3].map(i => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between">
                        <Skeleton w="55px" h={20} />
                        <Skeleton w="40px" h={20} />
                      </div>
                      <Skeleton h={6} />
                    </div>
                  ))
                ) : (
                  diff.map((d, i) => (
                    <div key={d.label}>
                      <div className="mb-2 flex items-center justify-between">
                        <span
                          className="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold"
                          style={{ background: d.bg, color: d.color, border: `1px solid ${d.border}` }}
                        >
                          {d.label}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-bold" style={{ color: d.color }}>{d.count}</span>
                          <span className="text-xs text-slate-600">solved</span>
                        </div>
                      </div>
                      <AnimatedBar count={d.count} refTotal={d.refTotal} color={d.color} glow={d.glow} delay={0.2 + i * 0.15} />
                    </div>
                  ))
                )}
              </div>

              {/* Acceptance rate */}
              <div className="mt-6 border-t border-base-700/50 pt-5">
                <div className="mb-2 flex justify-between text-xs">
                  <span className="text-slate-400">
                    Acceptance Rate
                    {!loading && (
                      <span className="ml-2 text-slate-600">
                        ({stats.acceptedSubmissions} accepted / {stats.totalSubmissions} submissions)
                      </span>
                    )}
                  </span>
                  {loading ? <Skeleton w="36px" h={16} /> : (
                    <span className="font-bold text-cyanAccent-400">{stats.acceptanceRate}%</span>
                  )}
                </div>
                <div style={{ height: 6, borderRadius: 99, background: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
                  <motion.div
                    key={stats.acceptanceRate}
                    initial={{ width: 0 }}
                    animate={{ width: loading ? "0%" : `${stats.acceptanceRate}%` }}
                    transition={{ duration: 1.4, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      height: "100%", borderRadius: 99,
                      background: "linear-gradient(to right,#38bdf8,#818cf8)",
                      boxShadow: "0 0 10px rgba(56,189,248,0.40)",
                    }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Highlight cards */}
            <div className="grid grid-cols-2 gap-3">
              {loading ? (
                [1,2,3,4].map(i => (
                  <div key={i} className="card-surface rounded-xl p-4" style={{ background: "rgba(3,7,18,0.55)" }}>
                    <Skeleton w="24px" h={18} />
                    <div className="mt-2 space-y-1">
                      <Skeleton h={14} />
                      <Skeleton w="70%" h={12} />
                    </div>
                  </div>
                ))
              ) : (
                hl.map((h, i) => (
                  <motion.div
                    key={h.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.15 + i * 0.07 }}
                    className="card-surface rounded-xl p-4"
                    style={{ background: "rgba(3,7,18,0.55)" }}
                  >
                    <h.icon size={18} className="mb-2 text-amber-400" />
                    <p className="text-sm font-semibold leading-tight text-white">{h.label}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{h.sub}</p>
                  </motion.div>
                ))
              )}
            </div>

            {/* Problem categories */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="card-surface rounded-xl p-4"
              style={{ background: "rgba(3,7,18,0.55)" }}
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">Problem Categories</p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Arrays", "Dynamic Programming", "Trees", "Graphs",
                  "Binary Search", "Sliding Window", "Backtracking",
                  "Two Pointers", "Stack / Queue", "Greedy",
                  "Heap", "Trie", "Linked Lists", "Bit Manipulation",
                ].map((tag) => (
                  <span key={tag} className="rounded-md border border-base-700/50 bg-base-800/80 px-2 py-1 text-[11px] text-slate-300">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

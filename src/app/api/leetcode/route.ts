import { NextResponse } from "next/server";

// ─── Fallback (accurate as of Aug 2026) ─────────────────────────────────────
const FALLBACK = {
  total: 270,
  easy: 68,
  medium: 151,
  hard: 51,
  ranking: 578207,
  totalSubmissions: 369,
  acceptedSubmissions: 361,
  acceptanceRate: 97.8,
  isFallback: true,
};

const USERNAME = "karthikrshet";
const BASE     = "https://alfa-leetcode-api.onrender.com";

export const dynamic = "force-dynamic";          // always run — no static cache
export const revalidate = 0;                     // CDN: rely on Cache-Control below

export async function GET() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000); // 6 s timeout

    // Fetch solved counts + profile in parallel
    const [solvedRes, profileRes] = await Promise.all([
      fetch(`${BASE}/${USERNAME}/solved`, {
        signal: controller.signal,
        next: { revalidate: 120 },              // ISR cache 2 min (Vercel edge)
      }),
      fetch(`${BASE}/${USERNAME}`, {
        signal: controller.signal,
        next: { revalidate: 120 },
      }),
    ]);
    clearTimeout(timer);

    if (!solvedRes.ok || !profileRes.ok) {
      return NextResponse.json(FALLBACK, {
        headers: { "Cache-Control": "public, s-maxage=120, stale-while-revalidate=60" },
      });
    }

    const solved  = await solvedRes.json();
    const profile = await profileRes.json();

    // ── alfa-leetcode-api response shapes ────────────────────────────────────
    // solved:   { solvedProblem, easySolved, mediumSolved, hardSolved, ... }
    // profile:  { ranking, submitStats: { acSubmissionNum: [{count, submissions}] } }

    const total    = solved.solvedProblem   ?? FALLBACK.total;
    const easy     = solved.easySolved      ?? FALLBACK.easy;
    const medium   = solved.mediumSolved    ?? FALLBACK.medium;
    const hard     = solved.hardSolved      ?? FALLBACK.hard;
    const ranking  = profile.ranking        ?? FALLBACK.ranking;

    // acSubmissionNum[0] == "All"
    const allSub        = profile.submitStats?.acSubmissionNum?.[0];
    const acceptedSubs  = allSub?.count       ?? FALLBACK.acceptedSubmissions;
    const totalSubs     = allSub?.submissions ?? FALLBACK.totalSubmissions;
    const acceptanceRate = totalSubs > 0
      ? Math.round((acceptedSubs / totalSubs) * 1000) / 10
      : FALLBACK.acceptanceRate;

    return NextResponse.json(
      {
        total, easy, medium, hard,
        ranking, totalSubmissions: totalSubs,
        acceptedSubmissions: acceptedSubs, acceptanceRate,
        isFallback: false,
        fetchedAt: new Date().toISOString(),
      },
      {
        headers: { "Cache-Control": "public, s-maxage=120, stale-while-revalidate=60" },
      }
    );
  } catch {
    // Network error / timeout → serve fallback
    return NextResponse.json(FALLBACK, {
      headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=30" },
    });
  }
}

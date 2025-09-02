
// ---------- File: apps/app/app/u/[handle]/profile-client.tsx ----------
"use client";
import React from "react";

// A client component that simulates: 1) checking build status, 2) showing progress,
// and 3) rendering a mock profile once "ready". No real backend required.
export default function ProfileClient({ handle, isMe, avatarUrl }: { handle: string; isMe: boolean; avatarUrl?: string }) {
  const [status, setStatus] = React.useState<"idle" | "checking" | "building" | "ready">("idle");
  const [progress, setProgress] = React.useState(0);
  const [stats, setStats] = React.useState<{ prs: number; merged: number; commits: number; repos: number } | null>(null);

  React.useEffect(() => {
    // Simulate a fresh build the first time a user lands here.
    setStatus("checking");
    const t1 = setTimeout(() => {
      setStatus("building");
      // fake progress
      let p = 0;
      const int = setInterval(() => {
        p += Math.random() * 18 + 8; // variable speed
        if (p >= 100) {
          p = 100;
          clearInterval(int);
          // produce mock stats deterministically-ish based on handle
          const seed = hash(handle);
          const commits = 50 + (seed % 150);
          const prs = 5 + (seed % 25);
          const merged = Math.max(0, Math.min(prs, prs - (seed % 5)));
          const repos = 3 + (seed % 12);
          setStats({ prs, merged, commits, repos });
          setStatus("ready");
        }
        setProgress(Math.floor(p));
      }, 250);
    }, 600);
    return () => {
      clearTimeout(t1);
    };
  }, [handle]);

  return (
    <div className="mt-8 rounded-3xl border border-black/15 p-6">
      {status !== "ready" ? (
        <div className="grid gap-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">{status === "checking" ? "Checking GitHub…" : "Building your profile…"}</div>
              <div className="text-xs text-black/60">We’ll pull your public PRs, commits, and repos.</div>
            </div>
            <div className="text-sm tabular-nums">{progress}%</div>
          </div>
          <div className="h-2 w-full overflow-hidden rounded bg-black/10">
            <div className="h-full bg-black" style={{ width: `${progress}%` }} />
          </div>
          <div className="text-xs text-black/60">(Mock) This simulates a background sync you’ll build with GitHub APIs and webhooks.</div>
        </div>
      ) : (
        <div className="grid gap-6">
          <div className="grid gap-1">
            <h2 className="text-lg font-semibold">Activity summary</h2>
            <p className="text-sm text-black/70">Here’s a quick snapshot of your open‑source work (mock data).</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="PRs opened" value={stats!.prs} />
            <StatCard label="PRs merged" value={stats!.merged} />
            <StatCard label="Commits" value={stats!.commits} />
            <StatCard label="Repos contributed" value={stats!.repos} />
          </div>

          <div className="grid gap-2">
            <h3 className="text-base font-semibold">Recent highlights</h3>
            <ul className="list-disc pl-5 text-sm text-black/80">
              <li>Opened PR to <em>awesome/oss</em> — “Improve docs for setup”</li>
              <li>Merged PR in <em>openboard/pixieui</em> — “Fix focus trap in dialog”</li>
              <li>Committed to <em>openboard/ecoroute</em> — “Refactor routing heuristic”</li>
            </ul>
            <p className="text-[11px] text-black/60">(Static examples above; swap with real data once GitHub integration is wired.)</p>
          </div>

          {isMe && (
            <div className="mt-2 flex items-center gap-3">
              <button
                onClick={() => {
                  setStatus("building");
                  setProgress(0);
                  setTimeout(() => setProgress(100), 1000);
                  setTimeout(() => setStatus("ready"), 1100);
                }}
                className="rounded-full border border-black px-4 py-2 text-sm font-semibold hover:bg-black hover:text-white"
              >
                Re‑sync (mock)
              </button>
              <a
                href={`https://github.com/${handle}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-black px-4 py-2 text-sm font-semibold hover:bg-black hover:text-white"
              >
                View GitHub
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-black/15 p-4">
      <div className="text-xs uppercase tracking-widest text-black/60">{label}</div>
      <div className="mt-1 text-2xl font-bold tabular-nums">{value}</div>
    </div>
  );
}

function hash(s: string) {
  // Quick, predictable hash for mock stats
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}


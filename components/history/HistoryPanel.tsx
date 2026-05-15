"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { HistoryList } from "@/components/history/HistoryList";
import type { HistorySession } from "@/lib/history-utils";
import { scorePercentage } from "@/lib/history-utils";

export function HistoryPanel() {
  const [sessions, setSessions] = useState<HistorySession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [passphrase, setPassphrase] = useState("");
  const [clearError, setClearError] = useState<string | null>(null);
  const [clearing, setClearing] = useState(false);

  const stats = useMemo(() => {
    const totalCards = sessions.reduce((sum, session) => sum + session.totalCards, 0);
    const totalScore = sessions.reduce((sum, session) => sum + session.score, 0);
    const skipped = sessions.reduce((sum, session) => sum + session.skipped, 0);

    return {
      sessions: sessions.length,
      totalCards,
      skipped,
      average: sessions.length ? Math.round(sessions.reduce((sum, session) => sum + scorePercentage(session.score, session.totalCards), 0) / sessions.length) : 0,
      totalScore,
    };
  }, [sessions]);

  async function loadHistory() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/history", { cache: "no-store" });

      if (!response.ok) {
        const result = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(result?.error ?? "Unable to load history");
      }

      const data = (await response.json()) as HistorySession[];
      setSessions(data);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Unable to load history");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadHistory();
  }, []);

  function closeDialog() {
    setDialogOpen(false);
    setPassphrase("");
    setClearError(null);
  }

  async function clearHistory() {
    setClearing(true);
    setClearError(null);

    try {
      const response = await fetch("/api/history", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passphrase }),
      });

      if (!response.ok) {
        const result = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(result?.error ?? "Unable to clear history");
      }

      setSessions([]);
      closeDialog();
    } catch (clearHistoryError) {
      setClearError(clearHistoryError instanceof Error ? clearHistoryError.message : "Unable to clear history");
    } finally {
      setClearing(false);
    }
  }

  return (
    <main className="page-shell">
      <header className="flex items-center justify-between gap-4 py-2">
        <Link href="/" className="focus-ring rounded-full text-sm font-black uppercase tracking-[0.28em] text-sumi">
          KanaFlash
        </Link>
        <Link
          href="/"
          className="focus-ring rounded-full border border-sumi/10 bg-white/60 px-4 py-2 text-sm font-bold text-ink transition hover:border-vermillion/40 hover:bg-white"
        >
          Back to setup
        </Link>
      </header>

      <section className="mx-auto w-full max-w-5xl flex-1 py-8 sm:py-12">
        <div className="paper-panel overflow-hidden rounded-[2.5rem] p-5 sm:p-8">
          <div className="flex flex-col gap-5 border-b border-sumi/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.28em] text-vermillion">Practice history</p>
              <h1 className="mt-3 text-4xl font-black tracking-[-0.06em] text-sumi sm:text-6xl">Your kana trail</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-stone">
                Newest sessions appear first. Use this page to notice which rows need one more calm repetition.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void loadHistory()}
                className="focus-ring rounded-2xl border border-sumi/10 bg-white/70 px-4 py-3 text-sm font-bold text-ink transition hover:border-vermillion/40 hover:bg-white"
              >
                Refresh
              </button>
              <button
                type="button"
                onClick={() => setDialogOpen(true)}
                disabled={sessions.length === 0}
                className="focus-ring rounded-2xl bg-sumi px-4 py-3 text-sm font-bold text-white transition hover:bg-vermillion disabled:cursor-not-allowed disabled:bg-sumi/25"
              >
                Clear history
              </button>
            </div>
          </div>

          <div className="my-6 grid gap-3 sm:grid-cols-4">
            <div className="rounded-3xl bg-white/60 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-stone">Sessions</p>
              <p className="mt-2 text-3xl font-black text-sumi">{stats.sessions}</p>
            </div>
            <div className="rounded-3xl bg-white/60 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-stone">Cards seen</p>
              <p className="mt-2 text-3xl font-black text-sumi">{stats.totalCards}</p>
            </div>
            <div className="rounded-3xl bg-white/60 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-stone">Average</p>
              <p className="mt-2 text-3xl font-black text-sumi">{stats.average}%</p>
            </div>
            <div className="rounded-3xl bg-white/60 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-stone">Skipped</p>
              <p className="mt-2 text-3xl font-black text-sumi">{stats.skipped}</p>
            </div>
          </div>

          {error ? (
            <p className="mb-5 rounded-2xl border border-vermillion/20 bg-vermillion/10 px-4 py-3 text-sm font-semibold text-vermillion">
              {error}
            </p>
          ) : null}

          <HistoryList sessions={sessions} loading={loading} />
        </div>
      </section>

      {dialogOpen ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-sumi/40 px-4 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="paper-panel w-full max-w-md rounded-[2rem] p-6 shadow-paper">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-vermillion">Confirm deletion</p>
            <h2 className="mt-3 text-2xl font-black text-sumi">Clear all session history?</h2>
            <p className="mt-3 text-sm leading-6 text-stone">
              Enter passphrase to confirm deletion of all session history. This cannot be undone.
            </p>

            <label className="mt-5 block text-sm font-bold text-ink" htmlFor="passphrase">
              Passphrase
            </label>
            <input
              id="passphrase"
              type="password"
              value={passphrase}
              onChange={(event) => setPassphrase(event.target.value)}
              className="focus-ring mt-2 w-full rounded-2xl border border-sumi/10 bg-white px-4 py-3 text-ink outline-none"
              autoFocus
            />

            {clearError ? <p className="mt-3 text-sm font-bold text-vermillion">{clearError}</p> : null}

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={closeDialog}
                disabled={clearing}
                className="focus-ring rounded-2xl border border-sumi/10 bg-white/75 px-5 py-3 text-sm font-black text-ink transition hover:border-vermillion/40 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void clearHistory()}
                disabled={clearing || passphrase.length === 0}
                className="focus-ring rounded-2xl bg-vermillion px-5 py-3 text-sm font-black text-white transition hover:bg-[#d93f30] disabled:cursor-not-allowed disabled:bg-vermillion/40"
              >
                {clearing ? "Clearing…" : "Clear history"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

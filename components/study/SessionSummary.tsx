"use client";

type SessionSummaryProps = {
  score: number;
  total: number;
  skipped: number;
  saving: boolean;
  saveError: string | null;
  onStudyAgain: () => void;
  onNewSession: () => void;
  onViewHistory: () => void;
};

export function SessionSummary({
  score,
  total,
  skipped,
  saving,
  saveError,
  onStudyAgain,
  onNewSession,
  onViewHistory,
}: SessionSummaryProps) {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const message = percentage >= 85 ? "Fast recognition is forming." : percentage >= 60 ? "Good pass — revisit skipped cards." : "Keep the deck small and repeat this row.";

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 items-center py-8">
      <div className="paper-panel w-full overflow-hidden rounded-[2.5rem] p-6 text-center sm:p-10">
        <p className="text-sm font-bold uppercase tracking-[0.28em] text-vermillion">Session complete</p>
        <h1 className="mt-4 text-5xl font-black tracking-[-0.06em] text-sumi sm:text-7xl">{percentage}%</h1>
        <p className="mt-3 text-base font-semibold text-stone">{message}</p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-3xl bg-white/70 p-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone">Score</p>
            <p className="mt-2 text-3xl font-black text-sumi">{score} / {total}</p>
          </div>
          <div className="rounded-3xl bg-white/70 p-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone">Skipped</p>
            <p className="mt-2 text-3xl font-black text-sumi">{skipped}</p>
          </div>
          <div className="rounded-3xl bg-white/70 p-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone">History</p>
            <p className="mt-2 text-sm font-bold text-sumi">{saving ? "Saving…" : saveError ? "Needs retry" : "Saved"}</p>
          </div>
        </div>

        {saveError ? (
          <p className="mt-5 rounded-2xl border border-vermillion/20 bg-vermillion/10 px-4 py-3 text-sm font-semibold text-vermillion">
            {saveError}
          </p>
        ) : null}

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <button
            type="button"
            onClick={onStudyAgain}
            className="focus-ring rounded-2xl bg-sumi px-5 py-4 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-vermillion"
          >
            Study again
          </button>
          <button
            type="button"
            onClick={onNewSession}
            className="focus-ring rounded-2xl border border-sumi/10 bg-white/75 px-5 py-4 text-sm font-black text-ink transition hover:-translate-y-0.5 hover:border-vermillion/40 hover:bg-white"
          >
            New session
          </button>
          <button
            type="button"
            onClick={onViewHistory}
            className="focus-ring rounded-2xl border border-sumi/10 bg-white/75 px-5 py-4 text-sm font-black text-ink transition hover:-translate-y-0.5 hover:border-vermillion/40 hover:bg-white"
          >
            View history
          </button>
        </div>
      </div>
    </section>
  );
}

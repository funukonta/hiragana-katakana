"use client";

type ScoreBarProps = {
  score: number;
  total: number;
  currentIndex: number;
  completed?: boolean;
  saving?: boolean;
  onQuit: () => void;
};

export function ScoreBar({ score, total, currentIndex, completed = false, saving = false, onQuit }: ScoreBarProps) {
  const current = completed ? total : Math.min(currentIndex + 1, total);
  const progress = total > 0 ? Math.min(100, Math.max(0, (current / total) * 100)) : 0;

  return (
    <header className="paper-panel sticky top-3 z-20 rounded-[1.5rem] p-3 sm:p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-2xl bg-sumi px-4 py-2 text-sm font-bold text-white">Score: {score} / {total}</div>
          <div className="rounded-2xl bg-white/70 px-4 py-2 text-sm font-bold text-ink">
            Card {current} of {total}
          </div>
          {saving ? <span className="text-xs font-semibold text-stone">Saving…</span> : null}
        </div>

        <button
          type="button"
          onClick={onQuit}
          disabled={saving}
          className="focus-ring rounded-2xl border border-sumi/10 bg-white/70 px-4 py-2 text-sm font-bold text-ink transition hover:border-vermillion/40 hover:bg-white disabled:cursor-wait disabled:opacity-60"
        >
          Quit
        </button>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-sumi/10">
        <div className="h-full rounded-full bg-vermillion transition-all duration-500" style={{ width: `${progress}%` }} />
      </div>
    </header>
  );
}

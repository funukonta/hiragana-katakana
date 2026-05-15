"use client";

import type { HistorySession } from "@/lib/history-utils";
import { formatDuration, formatScripts, formatSessionDate, scorePercentage } from "@/lib/history-utils";

type HistoryEntryProps = {
  session: HistorySession;
};

export function HistoryEntry({ session }: HistoryEntryProps) {
  const percentage = scorePercentage(session.score, session.totalCards);

  return (
    <article className="rounded-[1.75rem] border border-sumi/10 bg-white/70 p-5 transition hover:-translate-y-0.5 hover:border-vermillion/30 hover:bg-white">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-black text-sumi">{formatSessionDate(session.startedAt)}</p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-stone">
            {formatScripts(session.scripts)} · {formatDuration(session.startedAt, session.endedAt)}
          </p>
        </div>
        <div className="rounded-2xl bg-vermillion/10 px-4 py-2 text-sm font-black text-vermillion">
          {percentage}%
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto_auto] sm:items-center">
        <div className="flex flex-wrap gap-2">
          {session.groups.map((group) => (
            <span key={group} className="rounded-full bg-sumi/10 px-3 py-1 text-xs font-bold text-ink">
              {group}
            </span>
          ))}
        </div>
        <div className="rounded-2xl bg-rice px-4 py-3 text-sm font-bold text-sumi">
          Score {session.score} / {session.totalCards}
        </div>
        <div className="rounded-2xl bg-rice px-4 py-3 text-sm font-bold text-stone">Skipped {session.skipped}</div>
      </div>
    </article>
  );
}

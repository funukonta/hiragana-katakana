"use client";

import type { HistorySession } from "@/lib/history-utils";
import { HistoryEntry } from "./HistoryEntry";

type HistoryListProps = {
  sessions: HistorySession[];
  loading: boolean;
};

export function HistoryList({ sessions, loading }: HistoryListProps) {
  if (loading) {
    return (
      <div className="grid gap-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-36 animate-pulse rounded-[1.75rem] bg-white/50" />
        ))}
      </div>
    );
  }

  if (sessions.length === 0) {
    return (
      <div className="rounded-[2rem] border border-dashed border-sumi/20 bg-white/50 p-8 text-center">
        <div className="kana-glyph mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-vermillion/10 text-4xl font-black text-vermillion">
          ん
        </div>
        <h2 className="mt-5 text-2xl font-black tracking-[-0.03em] text-sumi">No sessions yet</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone">
          Complete or quit a study session and it will appear here with your score, skipped cards, and selected rows.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      {sessions.map((session) => (
        <HistoryEntry key={`${session.sessionId}-${session.endedAt}`} session={session} />
      ))}
    </div>
  );
}

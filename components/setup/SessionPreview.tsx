"use client";

import { GROUP_GUIDES, type KanaGroup, type ScriptType } from "@/lib/kana-data";
import { summarizeScripts } from "@/lib/session-utils";

type SessionPreviewProps = {
  scripts: ScriptType[];
  groups: KanaGroup[];
  totalCards: number;
  audioEnabled: boolean;
};

export function SessionPreview({ scripts, groups, totalCards, audioEnabled }: SessionPreviewProps) {
  const visibleGroups = groups.slice(0, 4);
  const hiddenGroupCount = Math.max(0, groups.length - visibleGroups.length);

  return (
    <aside className="paper-panel rounded-[2rem] p-5 sm:p-6 lg:sticky lg:top-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-vermillion">Session recipe</p>
          <h2 className="mt-2 text-2xl font-black text-sumi">{totalCards} cards</h2>
        </div>
        <div className="brush-circle kana-glyph text-5xl font-bold text-sumi">あ</div>
      </div>

      <div className="mt-6 space-y-4 text-sm">
        <div className="rounded-2xl bg-white/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone">Scripts</p>
          <p className="mt-1 font-bold text-ink">{summarizeScripts(scripts)}</p>
        </div>

        <div className="rounded-2xl bg-white/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone">Rows</p>
          {groups.length === 0 ? (
            <p className="mt-1 text-stone">No row selected yet.</p>
          ) : (
            <div className="mt-3 flex flex-wrap gap-2">
              {visibleGroups.map((group) => (
                <span key={group} className="rounded-full bg-vermillion/10 px-3 py-1 text-xs font-semibold text-vermillion">
                  {GROUP_GUIDES[group].rhythm}
                </span>
              ))}
              {hiddenGroupCount > 0 ? (
                <span className="rounded-full bg-sumi/10 px-3 py-1 text-xs font-semibold text-ink">+{hiddenGroupCount} more</span>
              ) : null}
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-white/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone">Learning loop</p>
          <ol className="mt-3 space-y-2 text-stone">
            <li>1. Listen first, then name the kana.</li>
            <li>2. Reveal the romaji only after recall.</li>
            <li>3. Tap “Got it” only when recognition felt instant.</li>
          </ol>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-sumi/10 bg-white/50 px-4 py-3">
          <span className="text-stone">Audio prompts</span>
          <span className="font-bold text-ink">{audioEnabled ? "Enabled" : "Muted"}</span>
        </div>
      </div>
    </aside>
  );
}

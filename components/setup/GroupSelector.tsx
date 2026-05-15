"use client";

import { GROUP_GUIDES, KANA_GROUPS, type KanaGroup } from "@/lib/kana-data";
import { toggleValue } from "@/lib/session-utils";

type GroupSelectorProps = {
  selected: KanaGroup[];
  onChange: (groups: KanaGroup[]) => void;
};

export function GroupSelector({ selected, onChange }: GroupSelectorProps) {
  return (
    <fieldset className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <legend className="text-sm font-semibold uppercase tracking-[0.24em] text-vermillion">Kana rows</legend>
          <p className="mt-1 text-sm text-stone">Small rows keep each session focused and confidence-building.</p>
        </div>
        <div className="flex gap-2 text-xs font-semibold">
          <button
            type="button"
            className="focus-ring rounded-full border border-sumi/10 bg-white/70 px-3 py-2 text-ink transition hover:border-vermillion/40"
            onClick={() => onChange([...KANA_GROUPS])}
          >
            Select all
          </button>
          <button
            type="button"
            className="focus-ring rounded-full border border-sumi/10 bg-white/70 px-3 py-2 text-ink transition hover:border-vermillion/40"
            onClick={() => onChange([])}
          >
            Clear
          </button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {KANA_GROUPS.map((group) => {
          const active = selected.includes(group);
          const guide = GROUP_GUIDES[group];

          return (
            <label key={group} className={`choice-tile min-h-[6.5rem] ${active ? "choice-tile--on" : "choice-tile--off"}`}>
              <input
                className="sr-only"
                type="checkbox"
                checked={active}
                onChange={() => onChange(toggleValue(selected, group))}
              />
              <span className="min-w-0">
                <span className="block text-sm font-bold tracking-wide">{group}</span>
                <span className={`mt-1 block text-xs ${active ? "text-white/80" : "text-stone"}`}>{guide.hint}</span>
                <span className={`mt-3 block truncate text-xs font-medium ${active ? "text-white/90" : "text-ink/70"}`}>
                  {guide.rhythm}
                </span>
              </span>
              <span
                aria-hidden="true"
                className={`h-3 w-3 shrink-0 rounded-full border ${active ? "border-white bg-white" : "border-sumi/20 bg-white"}`}
              />
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

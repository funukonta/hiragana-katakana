"use client";

import type { ScriptType } from "@/lib/kana-data";
import { displayScriptName, toggleValue } from "@/lib/session-utils";

type ScriptSelectorProps = {
  selected: ScriptType[];
  onChange: (scripts: ScriptType[]) => void;
};

const SCRIPT_COPY: Record<ScriptType, { sample: string; description: string }> = {
  hiragana: {
    sample: "あ い う",
    description: "Rounded characters for native Japanese words.",
  },
  katakana: {
    sample: "ア イ ウ",
    description: "Angular characters used for loanwords and emphasis.",
  },
};

export function ScriptSelector({ selected, onChange }: ScriptSelectorProps) {
  return (
    <fieldset className="space-y-3">
      <div>
        <legend className="text-sm font-semibold uppercase tracking-[0.24em] text-vermillion">Script</legend>
        <p className="mt-1 text-sm text-stone">Choose one script, or blend both once you feel warmed up.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {(["hiragana", "katakana"] as ScriptType[]).map((script) => {
          const active = selected.includes(script);

          return (
            <label key={script} className={`choice-tile ${active ? "choice-tile--on" : "choice-tile--off"}`}>
              <input
                className="sr-only"
                type="checkbox"
                checked={active}
                onChange={() => onChange(toggleValue(selected, script))}
              />
              <span>
                <span className="block text-base font-semibold">{displayScriptName(script)}</span>
                <span className={`mt-1 block text-xs ${active ? "text-white/75" : "text-stone"}`}>
                  {SCRIPT_COPY[script].description}
                </span>
              </span>
              <span className="kana-glyph text-2xl font-semibold leading-none">{SCRIPT_COPY[script].sample}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

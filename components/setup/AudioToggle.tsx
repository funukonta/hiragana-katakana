"use client";

type AudioToggleProps = {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
};

export function AudioToggle({ enabled, onChange }: AudioToggleProps) {
  return (
    <label className="choice-tile choice-tile--off items-start">
      <input
        className="mt-1 h-4 w-4 accent-vermillion"
        type="checkbox"
        checked={enabled}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="flex-1">
        <span className="block text-sm font-bold text-ink">Enable audio</span>
        <span className="mt-1 block text-xs leading-5 text-stone">
          Hear native Japanese kana audio on every new card, on reveal, and from the replay button.
        </span>
      </span>
      <span className="rounded-full bg-vermillion/10 px-3 py-1 text-xs font-semibold text-vermillion">
        {enabled ? "On" : "Off"}
      </span>
    </label>
  );
}

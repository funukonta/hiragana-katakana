"use client";

type StartButtonProps = {
  disabled: boolean;
  totalCards: number;
  scriptCount: number;
  groupCount: number;
  onStart: () => void;
};

export function StartButton({ disabled, totalCards, scriptCount, groupCount, onStart }: StartButtonProps) {
  const helper = disabled
    ? scriptCount === 0
      ? "Choose Hiragana, Katakana, or both to unlock the deck."
      : "Choose at least one kana row to begin."
    : `${totalCards} cards ready · ${scriptCount} script${scriptCount > 1 ? "s" : ""} · ${groupCount} row${groupCount > 1 ? "s" : ""}`;

  return (
    <div className="space-y-3">
      <button
        type="button"
        disabled={disabled}
        onClick={onStart}
        className="focus-ring group flex w-full items-center justify-center gap-3 rounded-2xl bg-sumi px-6 py-4 text-base font-bold text-white shadow-paper transition duration-200 hover:-translate-y-0.5 hover:bg-vermillion disabled:cursor-not-allowed disabled:bg-sumi/25 disabled:text-white/70 disabled:shadow-none disabled:hover:translate-y-0"
      >
        Start study session
        <span aria-hidden="true" className="transition group-hover:translate-x-1">
          →
        </span>
      </button>
      <p className={`text-center text-xs ${disabled ? "text-vermillion" : "text-stone"}`}>{helper}</p>
    </div>
  );
}
